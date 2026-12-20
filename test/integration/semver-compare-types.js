'use strict'

const { test } = require('tap')
const { SemVer } = require('../../')

test('SemVer.compare accepts strings and SemVer instances', t => {
  const version = new SemVer('1.2.3')
  const equalInstance = new SemVer('1.2.3')

  t.equal(version.compare(equalInstance), 0, 'compares SemVer instances')
  t.equal(version.compare('1.2.4'), -1, 'compares version strings')
  t.throws(() => version.compare({ version: '1.2.3' }), TypeError,
    'rejects non-SemVer objects')
  t.end()
})
