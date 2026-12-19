var crypto = require('node:crypto');

// Reject an unset key and credentials supplied outside the Authorization header.
exports.isAuthorized = function (configuredKey, header) {
  if (typeof configuredKey !== 'string' || !configuredKey.trim() ||
      typeof header !== 'string' || !header.startsWith('Bearer ')) return false;
  var expected = Buffer.from(configuredKey, 'utf8');
  var supplied = Buffer.from(header.slice(7), 'utf8');
  return expected.length === supplied.length && crypto.timingSafeEqual(expected, supplied);
};
