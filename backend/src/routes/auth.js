const express = require('express');
const router = express.Router();
const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// For credential (ID token) verification, only the client ID is needed
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// POST /api/auth/createuser - Create user (signup)
router.post('/createuser', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || name.trim().length < 2) {
    return res.status(400).json({ success: false, error: 'Name must be at least 2 characters' });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, error: 'Enter a valid email' });
  }
  if (!password || password.length < 5) {
    return res.status(400).json({ success: false, error: 'Password must be at least 5 characters' });
  }
  try {
    let user = await User.findOne({ email: email.trim().toLowerCase() });
    if (user) {
      return res.status(400).json({ success: false, error: 'User with this email already exists' });
    }
    user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    });
    const authtoken = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    res.json({ success: true, authtoken });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password required' });
  }
  try {
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(400).json({ success: false, error: 'Invalid credentials' });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ success: false, error: 'Invalid credentials' });
    }
    const authtoken = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    res.json({ success: true, authtoken });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// POST /api/auth/google — Verify Google access token and issue app JWT
router.post('/google', async (req, res) => {
  const { accessToken } = req.body;
  if (!accessToken) {
    return res.status(400).json({ success: false, error: 'Google access token is required' });
  }
  try {
    // 1. Fetch user profile from Google using the access token
    const googleRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!googleRes.ok) {
      return res.status(401).json({ success: false, error: 'Invalid Google access token' });
    }
    const { sub: googleId, name, email, picture } = await googleRes.json();

    // 2. Upsert user in MongoDB (find by email or googleId)
    let user = await User.findOne({ $or: [{ email }, { googleId }] });
    if (user) {
      // Keep googleId + picture up to date on subsequent logins
      if (!user.googleId) user.googleId = googleId;
      if (picture) user.picture = picture;
      await user.save();
    } else {
      user = await User.create({ name, email, picture, googleId });
    }

    // 3. Issue the app's own JWT (same shape as email/password login)
    const authtoken = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    res.json({ success: true, authtoken });
  } catch (err) {
    console.error('Google auth error:', err.message);
    res.status(500).json({ success: false, error: 'Google authentication failed' });
  }
});

module.exports = router;
