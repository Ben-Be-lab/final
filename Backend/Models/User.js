const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  fullName: String,
  password: { type: String, required: true }, // For initial check
  role: String
});

module.exports = mongoose.model('User', userSchema);