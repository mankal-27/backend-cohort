// Step 4: worker_threads worker that computes fib and posts the result back.
//
// FIXES (study these in one place):
//   1. Removed the dead fallback `n ?? workerData?.n ?? 40` -> echo back the n we actually computed.
//   2. Added input validation, so a bad message gets an error reply instead of a wrong result.
//   3. Indentation made consistent (2 spaces, like the other files).
const { parentPort } = require('node:worker_threads');
// FIX: removed unused `workerData` import. Why: we never pass workerData, input arrives by message.
// See: https://nodejs.org/api/worker_threads.html#workerworkerdata

function fibonacciSlow(n) {
  if (n <= 1) return n;
  return fibonacciSlow(n - 1) + fibonacciSlow(n - 2);
}

parentPort.on('message', ({ n }) => {
  // FIX: validate n before computing. Why: fibonacciSlow(undefined) returns undefined silently,
  // and a huge n would freeze this worker for minutes. See: https://nodejs.org/api/worker_threads.html#class-messageport
  if (!Number.isInteger(n) || n < 0 || n > 45) {
    parentPort.postMessage({ error: `invalid n: ${n}` });
    return;
  }

  const start = performance.now();
  const result = fibonacciSlow(n);
  const workerDurationMs = Number((performance.now() - start).toFixed(2));

  parentPort.postMessage({
    // FIX: `n ?? workerData?.n ?? 40` -> plain `n`. Why: n was already used above, so the fallback could never help.
    n,
    result,
    workerDurationMs,
  });
});
