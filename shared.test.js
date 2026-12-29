const test = require('node:test')
const assert = require('node:assert/strict')
const { removeShitFromSlackMessage } = require('./shared')

test('decodes Slack control characters throughout a message', async () => {
  const text = 'a &lt; b &amp;&amp; b &gt; c\n&lt;tag&gt;'
  assert.equal(await removeShitFromSlackMessage(text), 'a < b && b > c\n<tag>')
})

test('decodes exactly one layer and preserves numeric character support', async () => {
  const text = '&amp;lt; &amp;#62; &#38;gt; &#60; &#62; &quot;'
  assert.equal(await removeShitFromSlackMessage(text), '&lt; &#62; &gt; < > &quot;')
})

test('processes Slack links before unescaping literal angle brackets', async () => {
  const text = '<https://example.org|example.org> &lt;https://example.org|example.org&gt;'
  assert.equal(await removeShitFromSlackMessage(text), 'example.org <https://example.org|example.org>')
})
