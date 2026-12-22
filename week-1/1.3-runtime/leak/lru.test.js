const test = require('node:test');
const assert = require('node:assert/strict');
const { LRUCache } = require('./lru');

test('LRU never grows past its limit', () => {
  const cache = new LRUCache(2);
  for (let i = 0; i < 100; i += 1) cache.set(i, i);
  assert.equal(cache.size, 2);
});

test('LRU evicts the least recently used entry', () => {
  const cache = new LRUCache(2);
  cache.set('a', 1).set('b', 2);
  cache.get('a'); // 'b' is now the oldest
  cache.set('c', 3);
  assert.equal(cache.get('b'), undefined);
  assert.equal(cache.get('a'), 1);
  assert.equal(cache.get('c'), 3);
});

test('LRU updating a key does not evict anything', () => {
  const cache = new LRUCache(2);
  cache.set('a', 1).set('b', 2).set('a', 10);
  assert.equal(cache.size, 2);
  assert.equal(cache.get('a'), 10);
});

test('LRU rejects a bad limit', () => {
  for (const bad of [0, -1, 1.5, undefined]) {
    assert.throws(() => new LRUCache(bad), RangeError);
  }
});
