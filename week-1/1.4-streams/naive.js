// Class 1.4: the wrong way, on purpose. Read the whole file, then aggregate.
// Run: node week-1/1.4-streams/naive.js [file]
//
// FIXES (details next to each line):
//   1. Default file: 'sa.csv' -> 'sales.csv'.
//   2. Elapsed time: performance.now -> performance.now().
//   3. Short rows: skipped silently -> throw with the line number.
//   4. Bad or empty amounts: skipped or counted as 0 -> throw with the line number.
//   5. Replaced finished TODOs, fixed comment typos and spacing.
'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');

// FIX: 'sa.csv' -> 'sales.csv'. Why: gen.js writes sales.csv, so the default run failed
// with ENOENT (no such file). See: https://nodejs.org/api/errors.html#common-system-errors
const IN_FILE = process.argv[2] ?? path.join(__dirname, 'data', 'sales.csv');

async function main() {
  const startedAt = performance.now();

  // 1. Load the entire file into memory at once
  const content = await fs.readFile(IN_FILE, 'utf-8');

  // 2. Split into lines and sum amount per category
  const totals = new Map();
  let rows = 0;

  // Note: split('\n') also creates an array of all lines in memory
  const lines = content.split('\n');
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue; // the empty string after the last '\n'

    // Expected format: id,category,amount,date
    const c1 = line.indexOf(',');
    const c2 = line.indexOf(',', c1 + 1);
    const c3 = line.indexOf(',', c2 + 1);
    // FIX: `continue` -> `throw`. Why: skipping a broken row gives wrong totals that look
    // right. The throw rejects main(), so .catch reports it and sets exit code 1.
    // See: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw
    if (c1 === -1 || c2 === -1 || c3 === -1) {
      throw new Error(`Corrupt row at line ${i + 1}: expected 4 fields, got "${line}"`);
    }

    const category = line.slice(c1 + 1, c2);
    const rawAmount = line.slice(c2 + 1, c3);
    const amount = Number(rawAmount);

    // FIX: ignore NaN -> throw on NaN, Infinity or an empty field. Why: Number('') is 0, so
    // a missing amount was counted as a valid row, and bad text was silently dropped.
    // See: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number
    if (rawAmount.trim() === '' || !Number.isFinite(amount)) {
      throw new Error(`Corrupt row at line ${i + 1}: bad amount "${rawAmount}"`);
    }

    totals.set(category, (totals.get(category) ?? 0) + amount);
    rows += 1;
  }

  // FIX: performance.now -> performance.now(). Why: without () you subtract from the
  // function itself, which gives NaN. See: https://nodejs.org/api/perf_hooks.html#performancenow
  const elapsedMs = performance.now() - startedAt;
  const mem = process.memoryUsage();

  // 3. Print totals, elapsed time, and memory usage
  console.log(`File: ${IN_FILE}`);
  console.log(`Rows: ${rows.toLocaleString()}`);
  console.log('Totals by Category:');
  for (const [category, sum] of totals.entries()) {
    console.log(`  ${category}: ${sum.toFixed(2)}`);
  }
  console.log(`Elapsed: ${(elapsedMs / 1000).toFixed(2)}s`);
  console.log(
    `Memory: rss=${toMiB(mem.rss)} MiB, heapUsed=${toMiB(mem.heapUsed)} MiB, heapTotal=${toMiB(mem.heapTotal)} MiB, external=${toMiB(mem.external)} MiB`
  );
}

function toMiB(bytes) {
  return (bytes / 1024 ** 2).toFixed(1);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
