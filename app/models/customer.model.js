const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  contactInfo: {
    email: { type: String, trim: true },
    phone: { type: String, trim: true }
  },
  status: { type: String, enum: ['prospect','active','inactive'], default: 'prospect' }
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
