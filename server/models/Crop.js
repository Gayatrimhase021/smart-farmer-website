// server/models/Crop.js
const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  emoji: { type: String, default: '🌱' },
  season: {
    type: String,
    enum: ['kharif', 'rabi', 'annual', 'zaid'],
    required: true,
  },
  duration: String,       // e.g. "120 days"
  water: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
  },
  soil: String,           // e.g. "Loamy"
  temp: String,           // e.g. "10–25°C"
  fertilizer: String,     // e.g. "NPK 120:60:40"
  msp: String,            // e.g. "₹2,275/qtl"
  description: String,
  states: [String],       // recommended states
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Crop', cropSchema);
