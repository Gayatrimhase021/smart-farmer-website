// server/models/Scheme.js
const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  icon: String,
  category: {
    type: String,
    enum: ['central', 'state', 'insurance'],
    required: true,
  },
  badge: String,
  badgeLabel: String,
  desc: String,
  amount: String,
  eligibility: [String],
  applyUrl: String,
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Scheme', schemeSchema);
