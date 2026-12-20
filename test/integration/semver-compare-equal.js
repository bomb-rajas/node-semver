'use strict'

const { test } = require('tap')
const SemVer = require('../../classes/semver')

test('compare uses version-string equality before components', t => {
  const left = new SemVer('1.2.3')
  const right = new SemVer('1.2.3')
  right.major = 2

  t.equal(left.compare(right), 0)
  t.end()
})
