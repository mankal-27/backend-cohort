// Step 4: same routes as server.js, but /slow offloads fib to fib-worker.js.
//
// FIXES (study these in one place):
//   1. A crashed worker was never replaced (workerFatalError stuck forever) -> respawn lazily on next /slow.
//   2. Removed unused `const { error } = require('node:console')` and the duplicate `performance` import.
//   3. fib-worker can now reply { error } for bad input -> /slow turns that into a 500.
//   4. Documented the single-worker trade-off (requests queue one after another).
//   5. Typo and header-case consistency.
const http = require('node:http');
const { monitorEventLoopDelay } = require('node:perf_hooks');
const path = require('node:path');
// FIX: removed `{ performance }` import (it is a global) and unused `{ error }` from node:console.
// Why: dead imports hide what the file really depends on. See: https://nodejs.org/api/perf_hooks.html#performancenow
const { Worker } = require('node:worker_threads');

const histogram = monitorEventLoopDelay({ resolution: 10 });
histogram.enable();

// FIX: one fatal error flag that never reset -> `worker` variable that is cleared on exit and recreated on demand.
// Why: after one crash every /slow returned 500 until restart. Now the next request spawns a fresh worker.
// See: https://nodejs.org/api/worker_threads.html#event-exit
let worker = null;

function getWorker() {
  if (worker) return worker;

  const w = new Worker(path.join(__dirname, 'fib-worker.js'));
  // Prevent unhandled worker crashes from taking down the server unexpectedly
  w.on('error', (err) => console.error('Worker error: ', err));
  w.on('exit', (code) => {
    if (code !== 0) console.error(`fib-worker exited with code ${code}`);
    if (worker === w) worker = null; // forget the dead worker so getWorker() makes a new one
  });
  worker = w;
  return w;
}

// Serialize calls to a single persistent worker so responses match requests.
// FIX (trade-off, documented): one worker means /slow requests run one after another (535ms, then ~1056ms).
// The main thread stays free, but /slow throughput is 1 job at a time. A worker pool would run them in parallel.
// See: https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop
let queueTail = Promise.resolve();

function runFibInWorker(n) {
  const task = queueTail.then(
    () =>
      new Promise((resolve, reject) => {
        // FIX: take the worker when the task starts, not when queued. Why: an earlier task may have killed it.
        const w = getWorker();
        const onMessage = (msg) => {
          cleanup();
          if (msg.error) reject(new Error(msg.error));
          else resolve(msg);
        };
        const onError = (err) => {
          cleanup();
          reject(err);
        };
        const onExit = (code) => {
          cleanup();
          reject(new Error(`Worker exited early with code ${code}`));
        };
        const cleanup = () => {
          w.off('message', onMessage);
          w.off('error', onError);
          w.off('exit', onExit);
        };

        w.on('message', onMessage);
        w.on('error', onError);
        w.on('exit', onExit);
        w.postMessage({ n });
      })
  );

  // Keep the queue chain alive even if a previous task rejects
  queueTail = task.catch(() => {});
  return task;
}



const server = http.createServer(async (req, res) => {

  const { pathname } = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && pathname === '/fast') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Fast response!\n');

  } else if (req.method === 'GET' && pathname === '/slow') {
    const start = performance.now();
    try {
      const { result, workerDurationMs } = await runFibInWorker(40);
      const totalRequestMs = Number((performance.now() - start).toFixed(2));

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          result,
          workerDurationMs,
          totalRequestMs
        }) + '\n'
      );
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }) + '\n');
    }

  } else if (req.method === 'GET' && pathname === '/stats') {
    const stats = {
      minDelayMs: Number((histogram.min / 1e6).toFixed(2)),
      meanDelayMs: Number((histogram.mean / 1e6).toFixed(2)),
      p99DelayMs: Number((histogram.percentile(99) / 1e6).toFixed(2)),
      maxDelayMs: Number((histogram.max / 1e6).toFixed(2))
    };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(stats, null, 2) + '\n');

  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found\n');
  }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});
