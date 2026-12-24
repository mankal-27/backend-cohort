// Class 1.4: the wrong way, on purpose. Read the whole file, then aggregate.
// Run: node week-1/1.4-streams/naive.js [file]
'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');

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
    if (c1 === -1 || c2 === -1 || c3 === -1) {
      throw new Error(`Corrupt row at line ${i + 1}: expected 4 fields, got "${line}"`);
    }

    const category = line.slice(c1 + 1, c2);
    const rawAmount = line.slice(c2 + 1, c3);
    const amount = Number(rawAmount);

    if (rawAmount.trim() === '' || !Number.isFinite(amount)) {
      throw new Error(`Corrupt row at line ${i + 1}: bad amount "${rawAmount}"`);
    }

    totals.set(category, (totals.get(category) ?? 0) + amount);
    rows += 1;
  }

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
