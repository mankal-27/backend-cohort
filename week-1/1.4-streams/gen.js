// Class 1.4: stream-write a 1 GB CSV (id,category,amount,date)
// Run: node week-1/1.4-streams/gen.js
//
// FIXES (details next to each line):
//   1. makeRow: removed the spaces after the commas.
//   2. Header: removed the spaces after the commas.
//   3. Replaced finished TODOs with notes, and tidied semicolons and spacing.
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { pipeline } = require('node:stream/promises');
const { Readable } = require('node:stream');

const OUT_FILE = path.join(__dirname, 'data', 'sales.csv');
const TARGET_BYTES = 1024 ** 3; // 1 GB (use something tiny while developing)
const CATEGORIES = ['books', 'games', 'food', 'toys'];
const START_MS = Date.UTC(2026, 0, 1); // months start at 0, so 0 is January

function makeRow(id) {
  // One CSV line, including the newline.
  const category = CATEGORIES[id % CATEGORIES.length];
  const amount = (((id * 37) % 50000) / 100).toFixed(2);
  const dayOffset = id % 365;
  const date = new Date(START_MS + dayOffset * 86_400_000)
    .toISOString()
    .slice(0, 10);
  // FIX: spaces after the commas -> no spaces. Why: split(',') keeps them, so the
  // category would be ' books', a different key from 'books' in fixtures/sample.csv.
  // See: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
  return `${id},${category},${amount},${date}\n`;
}

function createCsvReadable(targetBytes) {
  let id = 0;
  let bytesSent = 0;
  let headerSent = false;

  return new Readable({
    encoding: 'utf-8',
    highWaterMark: 64 * 1024,
    read() {
      if (!headerSent) {
        headerSent = true;
        // FIX: 'id, category, amount, date' -> no spaces. Why: the column would be named
      // ' category', not 'category', and would not match fixtures/sample.csv.
      // See: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
      const header = 'id,category,amount,date\n';
        bytesSent += Buffer.byteLength(header, 'utf-8');
        this.push(header);
        return;
      }
      while (bytesSent < targetBytes) {
        const row = makeRow(id++);
        bytesSent += Buffer.byteLength(row, 'utf-8');
        // false means the internal buffer is full: stop until read() is called again.
        if (!this.push(row)) {
          break;
        }
      }

      if (bytesSent >= targetBytes) {
        this.push(null);
      }
    },
  });
}

async function main() {
  // Rows are produced on demand, so they are never all in memory. When dest.write()
  // returns false, the source is paused until dest emits 'drain'. pipeline handles this.
  // See: https://nodejs.org/en/learn/modules/backpressuring-in-streams

  await fs.promises.mkdir(path.dirname(OUT_FILE), { recursive: true });

  const source = createCsvReadable(TARGET_BYTES);
  const dest = fs.createWriteStream(OUT_FILE, {
    encoding: 'utf-8',
    highWaterMark: 64 * 1024,
  });

  await pipeline(source, dest);
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}

module.exports = { makeRow };
