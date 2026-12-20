'use strict'

const { test } = require('tap')
const SemVer = require('../../classes/semver')

test('compare returns zero for the identical version string without reparsing', t => {
  const version = new SemVer('1.2.3-beta.1')
  version.options = null
  version.options = {}
  Object.defineProperty(version.options, 'loose', {
    get () {
      throw new Error('must not reparse the identical version')
    },
  })
  t.equal(version.compare('1.2.3-beta.1'), 0)
  t.end()
})
