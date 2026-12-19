const test = require('node:test');
const assert = require('node:assert/strict');
const { isAuthorized } = require('../lib/admin-access');

test('admin export is disabled without a configured key', () => {
  for (const key of [undefined, '', '  ']) assert.equal(isAuthorized(key, 'Bearer demo-token'), false);
});
test('admin export rejects missing or malformed authorization', () => {
  for (const header of [undefined, '', 'demo-token', 'Basic demo-token']) assert.equal(isAuthorized('demo-token', header), false);
});
test('admin export rejects incorrect keys including length differences', () => {
  for (const header of ['Bearer wrong-token', 'Bearer x', 'Bearer demo-token-extra']) assert.equal(isAuthorized('demo-token', header), false);
});
test('admin export permits only the exact configured bearer key', () => {
  assert.equal(isAuthorized('demo-token', 'Bearer demo-token'), true);
});
