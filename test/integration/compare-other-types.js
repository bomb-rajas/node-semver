'use strict'

const { test } = require('tap')
const { SemVer } = require('../../')

test('SemVer.compare rejects non-SemVer values', t => {
  const version = new SemVer('1.2.3')

  t.equal(version.compare('1.2.3'), 0,
    'compare accepts an identical version string')
  t.equal(version.compare('1.2.4'), -1,
    'compare accepts a different version string')
  t.throws(() => version.compare({ version: '1.2.3' }), TypeError,
    'compare rejects an object that is not a SemVer instance')

  t.equal(version.compare(new SemVer('1.2.4')), -1)
  t.end()
})
