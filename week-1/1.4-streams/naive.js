// Class 1.4: the wrong way, on purpose. Read the whole file, then aggregate.
// Run: node week-1/1.4-streams/naive.js [file]
'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');

const IN_FILE = process.argv[2] ?? path.join(__dirname, 'data', 'sales.csv');

async function main() {
  // TODO: read the whole file with fs.readFile
  // TODO: sum amount per category
  // TODO: print totals, elapsed time and memory use
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
