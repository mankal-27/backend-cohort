// Checks for Class 1.1. Write your code in async.js next to this file and export:
//   module.exports = { sleep, readFileP, retry, withTimeout, TimeoutError };
// Run: npm test
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, 'async.js');
if (!fs.existsSync(file)) {
  test('1.1: create async.js to start', { skip: 'async.js not written yet' }, () => {});
} else {
  const lib = require(file);

  test('sleep waits about the given time', async () => {
    const t0 = performance.now();
    await lib.sleep(100);
    const ms = performance.now() - t0;
    assert.ok(ms >= 95 && ms < 200, `took ${Math.round(ms)} ms`);
  });

  test('readFileP resolves file contents and rejects for a missing file', async () => {
    const text = await lib.readFileP(__filename);
    assert.match(text, /Checks for Class 1.1/);
    await assert.rejects(lib.readFileP(path.join(__dirname, 'no-such-file.txt')));
  });

  test('retry succeeds when a function fails twice then works', async () => {
    let calls = 0;
    const flaky = async () => { calls++; if (calls < 3) throw new Error('fail ' + calls); return 'ok'; };
    assert.equal(await lib.retry(flaky, 3, 10), 'ok');
    assert.equal(calls, 3);
  });

  test('retry rethrows the last error after the final attempt', async () => {
    let calls = 0;
    const always = async () => { calls++; throw new Error('boom ' + calls); };
    await assert.rejects(lib.retry(always, 3, 10), /boom 3/);
    assert.equal(calls, 3);
  });

  test('withTimeout resolves fast work', async () => {
    assert.equal(await lib.withTimeout(lib.sleep(20).then(() => 'done'), 200), 'done');
  });

  test('withTimeout rejects slow work with TimeoutError', async () => {
    await assert.rejects(lib.withTimeout(lib.sleep(300), 50), (err) => err instanceof lib.TimeoutError);
  });

  test('three 100 ms tasks with Promise.all take about 100 ms, not 300', async () => {
    const t0 = performance.now();
    await Promise.all([lib.sleep(100), lib.sleep(100), lib.sleep(100)]);
    assert.ok(performance.now() - t0 < 200);
  });
}
