const test = require('node:test');
const assert = require('node:assert/strict');
const { assertPublishReady } = require('./publish-package-bundles');

test('assertPublishReady allows dry runs without credentials', () => {
  assert.equal(assertPublishReady({ DRY_RUN: '1' }), true);
});

test('assertPublishReady allows GitHub Actions publish without NODE_AUTH_TOKEN', () => {
  assert.equal(assertPublishReady({ GITHUB_ACTIONS: 'true' }), true);
});

test('assertPublishReady allows local manual publish with NODE_AUTH_TOKEN', () => {
  assert.equal(assertPublishReady({ NODE_AUTH_TOKEN: 'token' }), true);
});

test('assertPublishReady rejects real publish without CI or token', () => {
  assert.equal(assertPublishReady({}), false);
});