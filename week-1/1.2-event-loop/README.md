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

## Log

| Date | What I did |
| --- | --- |
| | |
