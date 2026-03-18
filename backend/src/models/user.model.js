const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  // Optional — Google OAuth users won't have a password
  password: {
    type: String,
    required: false,
    minlength: 5,
  },
  // Google OAuth fields
  googleId: {
    type: String,
    default: null,
  },
  picture: {
    type: String,
    default: null,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

userSchema.pre('save', async function () {
  // Only hash when a password is present and was modified
  if (!this.password || !this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

module.exports = mongoose.model('User', userSchema);
