const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'business'],
    required: true,
  },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  businessDetails: {
    name: String,
    address: String,
    contact: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
