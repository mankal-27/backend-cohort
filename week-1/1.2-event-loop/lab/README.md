# Event Loop Lab (Class 1.2)

Shows that **one synchronous CPU task blocks the whole Node process**, measures the damage, then removes it with worker threads
and explores the libuv thread pool.

## Files

| File | Step | Purpose | Status |
| --- | --- | --- | --- |
| `server.js` | 2-3 | `node:http` server with `/fast`, `/slow` (sync fib on the main thread), `/stats` (event loop delay) | built |
| `fib-worker.js` | 4 | `worker_threads` worker: computes fib, posts the result back | built |
| `server-worker.js` | 4 | Same routes as `server.js`, but `/slow` offloads fib to the worker | built |
| `threadpool.js` | 5 | Runs 8 `crypto.pbkdf2` calls at once and times each | built |

## `server.js`

Listens on port 3000.

| Route | Behaviour | Where it runs |
| --- | --- | --- |
| `GET /fast` | Replies `Fast response!` immediately | Main thread, almost no work |
| `GET /slow` | Naive recursive fib, returns `{ result, slowDurationMs }` | Main thread, on the call stack, synchronously |
| `GET /stats` | Event loop delay histogram as JSON, in milliseconds | Main thread |
| anything else | `404 Not Found` | Main thread |

### Why `/fast` stalls

Node runs your JavaScript on one thread. While fib is on the call stack, the event loop can't return to the poll phase to accept or
answer other requests. A `/fast` request arriving during `/slow` waits, even though it does no work. That wait is the lag.

### How lag is measured

`monitorEventLoopDelay({ resolution: 10 })` fires a timer about every 10 ms and records how late each tick actually runs.

- A healthy loop reads roughly 10 ms. That is the resolution, not real lag.
- A blocked loop records one huge sample, about as long as the block.
- Values are in **nanoseconds**. `/stats` divides by `1e6` to report ms.
- A single long stall is one sample among thousands, so it shows up in **max**, not in p99.
- The histogram is cumulative. Restart the server (or `histogram.reset()`) between runs so numbers don't mix.

## `server-worker.js`

Same routes as `server.js`, on port 3000 (stop `server.js` first). `/slow` sends `{ n: 40 }` to one persistent worker in
`fib-worker.js` and awaits its reply, so the main thread's call stack stays empty and `/fast` answers while fib runs.

| Detail | Behaviour |
| --- | --- |
| `/slow` reply | `{ result, workerDurationMs, totalRequestMs }` |
| Queue | One worker, so concurrent `/slow` requests run one after another (measured: ~535 ms, then ~1069 ms) |
| Worker crash | The request gets a 500. The dead worker is cleared on `'exit'` and a new one starts on the next `/slow` |
| Bad input | `fib-worker.js` replies `{ error }` and the route turns it into a 500 |

**Trade-off:** the main thread stays free, but `/slow` throughput is one job at a time. A worker pool would run them in parallel.

Docs: [worker_threads](https://nodejs.org/api/worker_threads.html), [event 'exit'](https://nodejs.org/api/worker_threads.html#event-exit)

## How to run

```sh
node lab/server.js                      # from the class folder
curl localhost:3000/fast                # instant
curl localhost:3000/slow                # takes a second or more
curl localhost:3000/stats               # event loop delay in ms
```

To see the blocking, call `/fast` from a second terminal while `/slow` is running. It hangs until `/slow` finishes.

### Before/after load test

```sh
npx autocannon -c 10 -d 10 localhost:3000/slow    # terminal A: hammer /slow
npx autocannon -c 1  -d 10 localhost:3000/fast     # terminal B: measure /fast latency
curl localhost:3000/stats                          # afterwards: p50, p99, max delay
```

Run it on `server.js` (before), then on `server-worker.js` (after). Record p50 and p99 `/fast` latency plus the event loop delay
numbers in the class README results table.

## Thread pool experiment (`threadpool.js`)

```sh
UV_THREADPOOL_SIZE=4 node lab/threadpool.js
UV_THREADPOOL_SIZE=8 node lab/threadpool.js
```

With 8 simultaneous `pbkdf2` calls, a pool of 4 should finish in two batches of 4, and a pool of 8 in a single batch of 8.

Measured (5,000,000 iterations per call): pool 4 finished calls 1-4 at about 1.0 s and calls 5-8 at about 2.0 s. Pool 8 finished
all 8 in one batch at about 1.3-1.6 s. Use enough iterations (about 1 s per call) or the batches are lost in noise. Full table
in the class README.

## Docs

- [monitorEventLoopDelay](https://nodejs.org/api/perf_hooks.html#perf_hooksmonitoreventloopdelayoptions)
- [Don't block the event loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
- [worker_threads](https://nodejs.org/api/worker_threads.html)
- [crypto.pbkdf2](https://nodejs.org/api/crypto.html#cryptopbkdf2password-salt-iterations-keylen-digest-callback)
- [UV_THREADPOOL_SIZE](https://nodejs.org/api/cli.html#uv_threadpool_sizesize)
- [http](https://nodejs.org/api/http.html)
