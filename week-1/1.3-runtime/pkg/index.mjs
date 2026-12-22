// ES module entry: a thin wrapper around the CommonJS file.
// An ES module can import CommonJS; module.exports arrives as the default import.
// See: https://nodejs.org/api/esm.html#interoperability-with-commonjs
import lib from './index.cjs';

export const { formatBytes } = lib;
