const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true }, // Egyedi felhasználónév
  password: { type: String, required: true } // Titkosított jelszó
});

module.exports = mongoose.model('User', UserSchema);