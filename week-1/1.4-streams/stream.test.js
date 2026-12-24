'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { Readable } = require('node:stream');
const { LineSplitter, summarize } = require('./stream');

const fixture = (name) => path.join(__dirname, 'fixtures', name);

async function linesOf(chunks) {
  const out = [];
  for await (const line of Readable.from(chunks.map((c) => Buffer.from(c))).pipe(new LineSplitter())) out.push(line);
  return out;
}

test('LineSplitter joins a row split across two chunks', async () => {
  assert.deepEqual(await linesOf(['id,amount\n1,1', '0\n2,25\n']), ['id,amount', '1,10', '2,25']);
});

test('LineSplitter emits the last line when there is no trailing newline', async () => {
  assert.deepEqual(await linesOf(['a\nb\nc']), ['a', 'b', 'c']);
});

test('LineSplitter keeps a multi-byte character split across chunks', async () => {
  const euro = Buffer.from('€');
  const out = [];
  const src = Readable.from([Buffer.concat([Buffer.from('price '), euro.subarray(0, 2)]), Buffer.concat([euro.subarray(2), Buffer.from('5\n')])]);
  for await (const line of src.pipe(new LineSplitter())) out.push(line);
  assert.deepEqual(out, ['price €5']);
});

test('totals for fixtures/sample.csv match the hand-checked values', async () => {
  const result = await summarize(fs.createReadStream(fixture('sample.csv'), { highWaterMark: 16 }));
  assert.deepEqual(result, { rows: 7, totals: { books: 15.6, games: 40.01, food: 107.25, toys: 19.99 } });
});

test('a corrupt row rejects the pipeline', async () => {
  await assert.rejects(summarize(fs.createReadStream(fixture('corrupt.csv'))), /line 3: bad amount "not-a-number"/);
});
