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

   > Promise.all rejects as soon as any one promise rejects, with that first error, and I lose the results of the others. Promise.allSettled never rejects. It waits for every promise and gives back an array of `{ status, value }` or `{ status, reason }`, so I can see which ones succeeded and which failed.

2. What happens if you forget await inside a try/catch block?

   > The try/catch only catches errors thrown synchronously. Without `await`, the promise is returned straight away and the function leaves the try block before it settles. If the promise rejects later, the catch never runs. The result is an unhandled rejection, and the code after it runs before the work has finished.

3. How would you send 100 HTTP requests with at most 5 in flight at once?

   > I'd write a pool (`promisePool(tasks, limit)`). It starts 5 workers, and each worker loops: take the next task from a shared index, `await` it, then take another until none are left. Then `await Promise.all` on the workers. At most 5 requests are in flight, and a new one starts as soon as any finishes. Firing all 100 at once would risk overloading the server, and sending them one by one would be slow.

## My results

Run with `node timing.js` (three 300 ms tasks):

| Run style | Elapsed |
| --- | --- |
| Sequential (`await` one after another) | 904 ms |
| `Promise.all` (all started together) | 300 ms |

- `npm test`: all 7 tests pass.
- Sequential takes the sum of the tasks (3 × 300). `Promise.all` takes only as long as the slowest one, because the timers run at the same time.
- **What surprised me:** the numbers were never exactly 900 and 300. `setTimeout` only guarantees *at least* that delay. The event loop checks timers in whole milliseconds, and the callback and promise resolution add a little more, so each timer is about 1–2 ms late. Sequential pays that three times, and `Promise.all` pays it once. The results were never below the target.
- `readFileP` (hand-written wrapper over the `fs.readFile` callback) and `util.promisify(fs.readFile)` returned the same string for `hello.txt` and both rejected with `ENOENT` for a missing file. `promisify` is shorter, but writing it by hand showed me what it does: resolve on success, reject on `err`.
- Not done: the stretch goals (`promisePool`, and `retry` with `AbortSignal`).

### When I would use each helper

- **`sleep(ms)`**: to pause inside async code. I use it for delays between steps, for spacing out requests, and as the wait inside `retry`.
- **`readFileP(path)`**: to use a callback-style API like `fs.readFile` with `await`. The same pattern works for any old callback API. When Node already provides a promise version, I'd use that or `util.promisify`.
- **`retry(fn, attempts, baseDelay)`**: for work that fails now and then for temporary reasons, such as network calls, rate limits and busy databases. The delay doubles each time so I don't hammer a struggling service. I wouldn't use it for errors that will never succeed, like a 400 or a bug. The last error is rethrown so the caller can see what went wrong.
- **`withTimeout(promise, ms)`**: when something might hang and I need an upper limit, such as an HTTP call or a database query. It rejects with `TimeoutError` so I can tell a timeout apart from other failures. It doesn't cancel the underlying work, only stops me waiting for it.

## Log

| Date | What I did |
| --- | --- |
| 2026-12-10 | Wrote `sleep`, `readFileP`, `retry`, `TimeoutError` and `withTimeout` in `async.js`, and all 7 tests pass. |
| 2026-12-10 | Wrote `timing.js`. Fixed two bugs: `delay` didn't return the promise, and the functions were never called. Got 904 ms sequential and 300 ms with `Promise.all`. |
| 2026-12-10 | Compared `readFileP` with `util.promisify`. Filled in the interview answers and these notes. |
