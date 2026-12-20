'use strict'

const { test } = require('tap')
const { SemVer } = require('../../')

test('SemVer.compare returns equality for its exact version string', t => {
  let reads = 0
  const options = {
    get loose () {
      reads++
      if (reads > 2) {
        throw new Error('options should not be read again')
      }
      return false
    },
  }
  const version = new SemVer('1.2.3-alpha.1+build.7', options)
  t.equal(version.compare(version.version), 0)
  t.end()
})
