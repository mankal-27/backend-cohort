// Step 2/3: node:http server. /fast returns at once, /slow runs fib(40) synchronously, /stats shows event loop delay.
const http = require('node:http');
const { monitorEventLoopDelay } = require('node:perf_hooks');

// Enable continuous event loop delay monitoring
const histogram = monitorEventLoopDelay({ resolution: 10 });
histogram.enable();

function fibonacciSlow(n) {
  if (n <= 1) return n;
  return fibonacciSlow(n - 1) + fibonacciSlow(n - 2);
}

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && pathname === '/fast') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Fast response!\n');

  } else if (req.method === 'GET' && pathname === '/slow') {
    const start = performance.now();
    const result = fibonacciSlow(40); // Blocks the event loop
    const durationMs = (performance.now() - start).toFixed(2);

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      result,
      slowDurationMs: Number(durationMs)
    }) + '\n');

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
