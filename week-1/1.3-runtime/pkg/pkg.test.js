// Proves the package loads both ways. Run: npm test
// Replace each todo with a real test. Load the package by its name ('tiny-lib'),
// not by a relative path, so your "exports" field is what gets tested.
const test = require('node:test');

test.todo('require() loads the package');
test.todo('import loads the package');
