// Step 4: same routes as server.js, but /slow offloads fib to fib-worker.js.
const http = require('node:http');
const { monitorEventLoopDelay } = require('node:perf_hooks');
const path = require('node:path');
const { Worker } = require('node:worker_threads');

const histogram = monitorEventLoopDelay({ resolution: 10 });
histogram.enable();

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
// Trade-off: one worker runs /slow jobs one after another (535 ms, then ~1056 ms).
// The main thread stays free, but a worker pool would be needed to run them in parallel.
let queueTail = Promise.resolve();

function runFibInWorker(n) {
  const task = queueTail.then(
    () =>
      new Promise((resolve, reject) => {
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
