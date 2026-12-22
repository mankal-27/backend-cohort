// Class 1.4: aggregate the CSV in flat memory.
// Run: node --max-old-space-size=100 week-1/1.4-streams/stream.js [file]
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const { Transform } = require('node:stream');
const { pipeline } = require('node:stream/promises');

const IN_FILE = process.argv[2] ?? path.join(__dirname, 'data', 'sales.csv');
const OUT_FILE = path.join(__dirname, 'data', 'results.json.gz');

// Bytes in, one line out.
class LineSplitter extends Transform {
  constructor() {
    super({ readableObjectMode: true });
    // TODO: what must survive from one chunk to the next?
  }

  _transform(chunk, encoding, callback) {
    // TODO
  }

  _flush(callback) {
    // TODO: what can still be left over at the end?
  }
}

// TODO: the step that sums amount per category and rejects corrupt rows

function startMemoryLog() {
  // TODO: log process.memoryUsage().rss every second.
  // Think: how will you stop it so the process can exit?
}

async function main() {
  // TODO: wire IN_FILE -> LineSplitter -> aggregation with pipeline
  // TODO: gzip the results into OUT_FILE
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}

module.exports = { LineSplitter };
