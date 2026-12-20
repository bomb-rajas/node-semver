'use strict'

const { test } = require('tap')
const SemVer = require('../../classes/semver')

test('SemVer compares a matching version string to itself', t => {
  const version = new SemVer('1.2.3')
  // A SemVer instance may carry an already-canonical version string that is
  // not parseable as a fresh SemVer; comparing that exact string is still equal.
  version.version = 'not-a-semver'
  t.equal(version.compare('not-a-semver'), 0)
  t.end()
})
