const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

const fetchUser = async (req, res, next) => {
  const token = req.header('auth-token');
  if (!token) {
    return res.status(401).json({ error: 'Please authenticate using a valid token' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'super_secret_key');
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ error: 'User not found' });
    }
    next();
  } catch (err) {
    console.error(err.message);
    return res.status(401).json({ error: 'Please authenticate using a valid token' });
  }
};

module.exports = fetchUser;
