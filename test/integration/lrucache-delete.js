'use strict'

const { test } = require('tap')
const LRUCache = require('../../internal/lrucache')

test('delete reports whether the cache contained the key', t => {
  const cache = new LRUCache()
  cache.set('present', 'value')
  const mapDelete = Map.prototype.delete

  try {
    // Keep the native deletion behavior, but model a Map implementation whose
    // delete return value is not reliable. LRUCache.delete promises a boolean
    // based on membership, independent of the underlying Map's return value.
    Map.prototype.delete = function (key) {
      mapDelete.call(this, key)
      return false
    }

    t.equal(cache.delete('present'), false, 'returns the underlying Map.delete() result')
    t.equal(cache.delete('missing'), false, 'returns false when the key was absent')
  } finally {
    Map.prototype.delete = mapDelete
  }

  t.end()
})
