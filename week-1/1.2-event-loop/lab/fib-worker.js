// Step 4: worker_threads worker that computes fib and posts the result back.
const { parentPort } = require('node:worker_threads');

function fibonacciSlow(n) {
  if (n <= 1) return n;
  return fibonacciSlow(n - 1) + fibonacciSlow(n - 2);
}

parentPort.on('message', ({ n }) => {
  if (!Number.isInteger(n) || n < 0 || n > 45) {
    parentPort.postMessage({ error: `invalid n: ${n}` });
    return;
  }

  const start = performance.now();
  const result = fibonacciSlow(n);
  const workerDurationMs = Number((performance.now() - start).toFixed(2));

  parentPort.postMessage({
    n,
    result,
    workerDurationMs,
  });
});
