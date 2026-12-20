'use strict'

const { test } = require('tap')
const { SemVer } = require('../../')

test('SemVer.compare coerces string versions with the instance options', t => {
  const version = new SemVer('1.2.3', { loose: true })

  t.equal(version.compare('1.2.3'), 0, 'compares an identical version string')
  t.equal(version.compare('v1.2.4'), -1, 'compares a loosely formatted string')
  t.equal(version.compare('1.2.3+build'), 0, 'ignores build metadata')
  t.throws(() => version.compare({ version: '1.2.3' }), TypeError,
    'rejects objects instead of treating them as SemVer instances')
  t.end()
})
