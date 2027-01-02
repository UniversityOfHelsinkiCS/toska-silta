'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const { removeShitFromSlackMessage } = require('./shared')

test('slack channel references are forwarded as channel names', async () => {
  const text = 'see <#C02GJF82R7W|silta-devaus> please'

  assert.equal(await removeShitFromSlackMessage(text), 'see #silta-devaus please')
})

test('every slack channel reference in a message is rewritten', async () => {
  const text = '<#C111|general> and <#C222|random>'

  assert.equal(await removeShitFromSlackMessage(text), '#general and #random')
})

test('slack links are still reduced to their labels', async () => {
  const text = 'docs <https://example.org|example.org>'

  assert.equal(await removeShitFromSlackMessage(text), 'docs example.org')
})
