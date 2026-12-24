// Class 1.4: aggregate the CSV in flat memory.
// Run: node --max-old-space-size=100 week-1/1.4-streams/stream.js [file]
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const { Transform, Writable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { StringDecoder } = require('node:string_decoder');

const IN_FILE = process.argv[2] ?? path.join(__dirname, 'data', 'sales.csv');
const OUT_FILE = path.join(__dirname, 'data', 'results.json.gz');
const HEADER = 'id,category,amount,date';

// Bytes in, one line out.
class LineSplitter extends Transform {
  constructor() {
    super({ readableObjectMode: true });
    // A chunk can end in the middle of a line, or in the middle of a multi-byte
    // UTF-8 character. Both must survive until the next chunk arrives.
    this.decoder = new StringDecoder('utf8');
    this.tail = '';
  }

  _transform(chunk, encoding, callback) {
    const lines = (this.tail + this.decoder.write(chunk)).split('\n');
    this.tail = lines.pop(); // the last piece may be an unfinished line
    for (const line of lines) this.push(stripCR(line));
    callback();
  }

  _flush(callback) {
    // The input ended: emit a last line that had no trailing newline.
    const rest = this.tail + this.decoder.end();
    if (rest) this.push(stripCR(rest));
    callback();
  }
}

function stripCR(line) {
  return line.endsWith('\r') ? line.slice(0, -1) : line;
}

// Lines in, one JSON summary out (at the end). Sums in integer cents, so
// millions of additions don't accumulate floating-point error.
class CategoryTotals extends Transform {
  constructor() {
    super({ writableObjectMode: true });
    this.cents = new Map();
    this.lineNo = 0;
    this.rows = 0;
    this.result = null;
  }

  _transform(line, encoding, callback) {
    this.lineNo += 1;
    if (this.lineNo === 1) {
      return callback(line === HEADER ? null : new Error(`Unexpected header "${line}", expected "${HEADER}"`));
    }
    if (line === '') return callback();

    const fields = line.split(',');
    if (fields.length !== 4) {
      return callback(new Error(`Corrupt row at line ${this.lineNo}: expected 4 fields, got "${line}"`));
    }
    const [, category, rawAmount] = fields;
    const amount = Number(rawAmount);
    if (rawAmount.trim() === '' || !Number.isFinite(amount)) {
      return callback(new Error(`Corrupt row at line ${this.lineNo}: bad amount "${rawAmount}"`));
    }

    this.cents.set(category, (this.cents.get(category) ?? 0) + Math.round(amount * 100));
    this.rows += 1;
    callback();
  }

  _flush(callback) {
    const totals = {};
    for (const [category, cents] of this.cents) totals[category] = cents / 100;
    this.result = { rows: this.rows, totals };
    callback(null, JSON.stringify(this.result, null, 2) + '\n');
  }
}

// Run any readable through the splitter and totals; resolve with the summary.
async function summarize(source) {
  const totals = new CategoryTotals();
  const discard = new Writable({ write(chunk, encoding, cb) { cb(); } });
  await pipeline(source, new LineSplitter(), totals, discard);
  return totals.result;
}

function startMemoryLog() {
  let peak = 0;
  const sample = () => {
    const rss = process.memoryUsage().rss;
    peak = Math.max(peak, rss);
    return rss;
  };
  sample();
  const timer = setInterval(() => console.log(`rss ${toMiB(sample())} MiB`), 1000);
  timer.unref(); // don't let the logger keep the process alive
  return () => {
    clearInterval(timer);
    sample();
    return peak;
  };
}

function toMiB(bytes) {
  return (bytes / 1024 ** 2).toFixed(1);
}

async function main() {
  const startedAt = performance.now();
  const stopMemoryLog = startMemoryLog();
  const totals = new CategoryTotals();
  let peak;

  // Write to a temp file and rename only on success: a failed run must not
  // truncate the results of the last good run.
  const tmpFile = OUT_FILE + '.tmp';
  try {
    await fs.promises.mkdir(path.dirname(OUT_FILE), { recursive: true });
    await pipeline(
      fs.createReadStream(IN_FILE),
      new LineSplitter(),
      totals,
      zlib.createGzip(),
      fs.createWriteStream(tmpFile),
    );
    await fs.promises.rename(tmpFile, OUT_FILE);
  } catch (err) {
    await fs.promises.rm(tmpFile, { force: true }).catch(() => {});
    throw err;
  } finally {
    peak = stopMemoryLog();
  }

  const elapsedMs = performance.now() - startedAt;
  console.log(`File: ${IN_FILE}`);
  console.log(`Rows: ${totals.result.rows.toLocaleString()}`);
  console.log('Totals by category:');
  for (const [category, sum] of Object.entries(totals.result.totals)) {
    console.log(`  ${category}: ${sum.toFixed(2)}`);
  }
  console.log(`Elapsed: ${(elapsedMs / 1000).toFixed(2)}s`);
  console.log(`Peak rss: ${toMiB(peak)} MiB`);
  console.log(`Results: ${OUT_FILE}`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  });
}

module.exports = { LineSplitter, CategoryTotals, summarize };
