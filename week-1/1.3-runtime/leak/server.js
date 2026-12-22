// Class 1.3, stage 2: the fixed server. Compare with server-leaky.js.
//
// FIXES (study these in one place):
//   1. Unbounded Map -> LRUCache with a maximum size.
//   2. Listener never removed -> removed when the response closes.
// Run:      node leak/server.js
// Snapshot: kill -USR2 <pid>
const http = require('node:http');
const path = require('node:path');
const v8 = require('node:v8');
const { EventEmitter } = require('node:events');
const { LRUCache } = require('./lru');

const PORT = Number(process.env.PORT) || 3000;
// FIX: new Map() grew forever -> holds at most 500 entries.
// Why: an evicted value is unreachable, so the GC can free it.
// See: https://nodejs.org/en/learn/diagnostics/memory
const cache = new LRUCache(500);
const bus = new EventEmitter();
let requests = 0;

const server = http.createServer((req, res) => {
  requests += 1;
  const key = `${req.url}#${requests}`;
  const body = JSON.stringify({ key, data: 'x'.repeat(1024) });
  cache.set(key, body);

  const onInvalidate = () => cache.delete(key);
  bus.on('invalidate', onInvalidate);
  // FIX: the listener stayed on the bus forever -> removed once this response is over.
  // Why: an emitter strongly references its listeners. 'close' also fires if the
  // client disconnects early, so aborted requests are cleaned up too.
  // See: https://nodejs.org/api/events.html#emitteroffeventname-listener
  res.once('close', () => bus.off('invalidate', onInvalidate));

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
  const file = v8.writeHeapSnapshot(path.join(__dirname, `fixed-${Date.now()}.heapsnapshot`));
  console.log(`snapshot written: ${file}`);
});

server.on('error', (err) => {
  console.error(`server error: ${err.message}`); // e.g. port already in use
  process.exit(1);
});

server.listen(PORT, () => console.log(`fixed server on :${PORT}, pid ${process.pid}`));
