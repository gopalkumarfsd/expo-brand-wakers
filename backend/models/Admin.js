const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true } // Production mein password ko bcrypt se hash karna chahiye
});

module.exports = mongoose.model('Admin', adminSchema);