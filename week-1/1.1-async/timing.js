const delay = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function runSequential() {
  const start = performance.now();
  const a = await delay(300, 'A');
  const b = await delay(300, 'B');
  const c = await delay(300, 'C');
  console.log(`Sequential: ${(performance.now() - start).toFixed(0)} ms`, [a, b, c]);
}

async function runParallel() {
  const start = performance.now();
  const results = await Promise.all([
    delay(300, 'A'),
    delay(300, 'B'),
    delay(300, 'C'),
  ]);
  console.log(`Promise.all: ${(performance.now() - start).toFixed(0)} ms`, results);
}

(async () => {
    await runSequential();
    await runParallel();
})();