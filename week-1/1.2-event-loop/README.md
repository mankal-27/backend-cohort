# Class 1.2: The event loop, microtasks and the libuv thread pool

**Week 1** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Name the event loop phases and what runs in each
- Predict output order across timers, setImmediate, nextTick and promises
- Know which operations use the libuv thread pool
- Measure event loop lag and remove it with worker threads

## The assignment

Predict-the-output puzzles, then an Event Loop Lab that measures blocking and fixes it.

## What to build

1. puzzles/: write 10 snippets mixing setTimeout, setImmediate, nextTick, promises and fs.readFile. Write your prediction as a comment, then run and record whether you were right
2. lab/server.js: node:http server with /fast (returns at once) and /slow (computes fib(40) synchronously)
3. Measure /fast latency while /slow is hammered, using autocannon and monitorEventLoopDelay
4. Move fib into a worker thread and measure again
5. Thread-pool experiment: run 8 crypto.pbkdf2 calls at once with UV_THREADPOOL_SIZE=4, then 8, and time them
6. README.md: a results table (p50, p99, max event loop delay) before and after

## Done when

- [ ] 10 puzzles with written predictions and an explanation for every miss
- [ ] Before/after numbers show /fast is no longer blocked
- [ ] pbkdf2 timings show batches of 4 vs a single batch of 8

## Stretch goals

- Build a worker pool that reuses 4 workers instead of spawning one per request

## Interview check

Answer in your own words before moving on.

1. In what order do setTimeout(fn, 0) and setImmediate(fn) run inside an fs callback, and why?

   > _Your answer:_

2. How can process.nextTick starve I/O?

   > _Your answer:_

3. Which Node operations run on the libuv thread pool?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

### Before/after: `/slow` hammered, `/fast` measured

Measured with `autocannon` (10 connections on `/slow` for 10 s, 1 connection on `/fast` for 8 s, started 1 s later) and
`/stats`, on one machine, one run each. `/slow` is `fib(40)`, about 525 ms per call.

| Metric | `server.js` (before) | `server-worker.js` (after) |
| --- | --- | --- |
| `/fast` responses completed in 8 s | 0 (1 sent, never answered) | 339,488 |
| `/fast` latency p50 / p99 / max | none completed | 0 ms / 0 ms / 7 ms |
| Event loop delay, mean | 143.51 ms | 10.25 ms |
| Event loop delay, p99 | 2663.38 ms | 11.07 ms |
| Event loop delay, max | 3175.09 ms | 13.66 ms |
| `/slow` completed / errors | 19 / 4 timeouts | 16 / 0 |
| `/slow` latency p50 / p99 | 2110 ms / 8421 ms | 4792 ms / 6152 ms |

Reading it: before, the main thread was blocked, so `/fast` got no answer. After, the loop delay stays near the 10 ms timer
resolution. `/slow` is not faster, because one worker runs jobs one at a time, so each request waits in the queue. A worker
pool would raise `/slow` throughput (see stretch goals).

### Thread pool: 8 `crypto.pbkdf2` calls at once

`lab/threadpool.js`: 8 async `pbkdf2` calls (5,000,000 iterations, sha512), started together, on Node v26.10.0, 10-core
machine. Each time is measured from one shared start. Two runs per pool size; the per-call table is run 1.

| Pool size | Call 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `UV_THREADPOOL_SIZE=4` (ms) | 1001 | 1012 | 958 | 960 | 1923 | 1931 | 1994 | 2004 |
| `UV_THREADPOOL_SIZE=8` (ms) | 1570 | 1482 | 1478 | 1316 | 1383 | 1389 | 1539 | 1449 |

| Pool size | First batch (calls finishing first) | Second batch | Batches seen |
| --- | --- | --- | --- |
| 4, run 1 / run 2 | 958-1012 ms / 985-1008 ms | 1923-2004 ms / 2020-2087 ms | 2 |
| 8, run 1 / run 2 | 1316-1570 ms / 1302-1567 ms | none | 1 |

Reading it: with a pool of 4, calls 5-8 wait in the thread pool queue until a thread is free, so they finish at about 2x the
time of calls 1-4. With a pool of 8, all 8 run at once and finish in one batch. That batch took about 1.3-1.6 s, not 1 s,
because 8 threads running together are slower each than 4 (shared caches and memory bandwidth, mixed performance and
efficiency cores). At the first attempt, 500,000 iterations took only ~95 ms per call and the pattern was hard to see.

_What surprised you:_

## Log

| Date | What I did |
| --- | --- |
| 2026-12-18 | Thread pool experiment (`lab/threadpool.js`): 8 pbkdf2 calls with pool 4 vs 8, results table above |
