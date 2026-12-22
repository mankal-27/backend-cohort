// Proves the package loads both ways. Run: npm test
// The package is loaded by its NAME, so Node resolves it through "exports".
// See: https://nodejs.org/api/packages.html#self-referencing-a-package-using-its-name
const test = require('node:test');
const assert = require('node:assert/strict');

test('require() loads the package', () => {
  const { formatBytes } = require('tiny-lib');
  assert.equal(formatBytes(1536), '1.5 KB');
  assert.match(require.resolve('tiny-lib'), /index\.cjs$/);
});

test('import loads the package', async () => {
  const { formatBytes } = await import('tiny-lib'); // uses the "import" condition
  assert.equal(formatBytes(0), '0 B');
});

test('require and import share one implementation', async () => {
  const esm = await import('tiny-lib');
  assert.equal(esm.formatBytes, require('tiny-lib').formatBytes);
});

test('rejects invalid input', () => {
  const { formatBytes } = require('tiny-lib');
  for (const bad of [-1, NaN, Infinity, '10']) {
    assert.throws(() => formatBytes(bad), TypeError);
  }
});
