// server/models/Application.js
const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fullName: { type: String, required: true },
  aadhaar: { type: String, required: true },
  bankAccount: { type: String, required: true },
  landHolding: { type: Number, required: true },
  schemeName: { type: String, required: true },
  schemeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Scheme' },
  status: {
    type: String,
    enum: ['submitted', 'under_review', 'approved', 'rejected'],
    default: 'submitted',
  },
  submittedAt: { type: Date, default: Date.now },
  remarks: String,
});

module.exports = mongoose.model('Application', applicationSchema);
