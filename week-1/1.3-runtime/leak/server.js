// Class 1.3 memory leak lab. Write the code yourself.
//
// Stage 1: leak on purpose
//   TODO: HTTP server
//   TODO: cache every response in a global Map
//   TODO: add an event listener on every request
//   TODO: log process.memoryUsage().heapUsed every 5 seconds
//   TODO: a way to take heap snapshots (--inspect or v8.writeHeapSnapshot)
//
// Commit this leaking version and record your numbers BEFORE fixing it.
//
// Stage 2: fix
//   TODO: bounded LRU cache
//   TODO: remove the listeners
