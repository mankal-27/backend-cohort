// Class 1.3, stage 1: a server that leaks ON PURPOSE. The fix is in server.js.
//   Leak 1: a global Map that only ever grows.
//   Leak 2: a listener added to a long-lived emitter per request, never removed.
// Run:      node leak/server-leaky.js
// Snapshot: kill -USR2 <pid>   (writes a .heapsnapshot file next to this one)
const http = require('node:http');
const path = require('node:path');
const v8 = require('node:v8');
const { EventEmitter } = require('node:events');

const PORT = Number(process.env.PORT) || 3000;
const cache = new Map(); // LEAK 1: module scope, so it lives as long as the process
const bus = new EventEmitter(); // LEAK 2: long-lived, so its listeners live too
let requests = 0;

const server = http.createServer((req, res) => {
  requests += 1;
  // The counter makes every key new, like real traffic with many distinct URLs.
  const key = `${req.url}#${requests}`;
  const body = JSON.stringify({ key, data: 'x'.repeat(1024) });
  cache.set(key, body); // never deleted

  // The closure uses `key`, so the listener keeps that string alive. Never removed.
  bus.on('invalidate', () => cache.delete(key));

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(body);
});

const started = Date.now();
setInterval(() => {
  const seconds = Math.round((Date.now() - started) / 1000);
  const mb = (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1);
  console.log(`t=${seconds}s heapUsed=${mb}MB cache=${cache.size} listeners=${bus.listenerCount('invalidate')}`);
}, 5000);

process.on('SIGUSR2', () => {
  const file = v8.writeHeapSnapshot(path.join(__dirname, `leaky-${Date.now()}.heapsnapshot`));
  console.log(`snapshot written: ${file}`);
});

server.on('error', (err) => {
  console.error(`server error: ${err.message}`); // e.g. port already in use
  process.exit(1);
});

server.listen(PORT, () => console.log(`leaky server on :${PORT}, pid ${process.pid}`));
