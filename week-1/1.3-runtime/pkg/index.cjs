// CommonJS entry: the ONE real implementation. index.mjs only re-exports it, so
// require() and import() share the same functions (no "dual package hazard").
// See: https://nodejs.org/api/packages.html#dual-commonjses-module-packages
'use strict';

const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'];

// 1536 -> "1.5 KB"
function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) {
    throw new TypeError(`bytes must be a non-negative number, got ${bytes}`);
  }
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < UNITS.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${Number(value.toFixed(1))} ${UNITS[unit]}`;
}

module.exports = { formatBytes };
