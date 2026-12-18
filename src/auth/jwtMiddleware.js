/**
 * src/auth/jwtMiddleware.js
 * Token verification and session expiry formatting using jsonwebtoken and moment.
 */

const jwt = require('jsonwebtoken');
const moment = require('moment');

function verifyBearerToken(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) {
    return res.status(401).json({ error: 'Missing bearer token' });
  }
  try {
    const secret = process.env.JWT_SECRET || '';
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    req.expiresLabel = moment.unix(decoded.exp || 0).toISOString();
    return next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid token' });
  }
}

module.exports = {
  verifyBearerToken,
};
