# Class 1.1: Async JavaScript: call stack, callbacks, promises, async/await

**Week 1** · Study the lesson in the tracker first, then build this yourself. No copy-paste.

## Objectives

- Explain how a single-threaded runtime runs async work without blocking
- Convert callback APIs to promises by hand
- Choose between sequential, parallel and limited-concurrency execution
- Handle errors and rejections correctly in async code

## The assignment

Build a small async utilities library and prove its behaviour with timings.

## What to build

1. sleep(ms): setTimeout wrapped in a Promise
2. readFileP(path): wrap fs.readFile (callback API) in a Promise by hand, then compare with util.promisify
3. Timing script: three 300 ms tasks run sequentially and then with Promise.all, logging elapsed time with performance.now()
4. retry(fn, attempts, baseDelay): exponential backoff, rethrows the last error
5. withTimeout(promise, ms): rejects with a TimeoutError if the promise is slower
6. README.md: your timing results and one paragraph on when you would use each helper

## Done when

- [ ] Sequential run prints about 900 ms and Promise.all about 300 ms
- [ ] retry succeeds against a function that fails twice, then succeeds
- [ ] retry rethrows the final error after the last attempt
- [ ] withTimeout rejects with a named error class
- [ ] No unhandled rejection warnings when you run any script

## Stretch goals

- promisePool(tasks, limit): run 100 tasks with at most 5 in flight
- Rewrite retry with AbortSignal support

## Interview check

Answer in your own words before moving on.

1. What is the difference between Promise.all and Promise.allSettled when one promise rejects?

   > _Your answer:_

2. What happens if you forget await inside a try/catch block?

   > _Your answer:_

3. How would you send 100 HTTP requests with at most 5 in flight at once?

   > _Your answer:_

## My results

_Timings, screenshots, numbers, what surprised you._

## Log

| Date | What I did |
| --- | --- |
| | |
