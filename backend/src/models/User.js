const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    displayName: { type: String, trim: true },
    bio: { type: String, trim: true, maxlength: 500 },
    avatar: { type: String, trim: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model('User', userSchema);
