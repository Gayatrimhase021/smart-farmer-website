// server/models/MarketPrice.js
const mongoose = require('mongoose');

const marketPriceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: {
    type: String,
    enum: ['vegetables', 'cereals', 'oilseeds'],
    required: true,
  },
  mandi: String,
  state: String,
  modal: Number,   // Modal price (₹/quintal)
  min: Number,     // Minimum price
  max: Number,     // Maximum price
  prev: Number,    // Previous day's modal price (for % change)
  unit: { type: String, default: '₹/qtl' },
  date: { type: Date, default: Date.now },
});

// Index for fast queries
marketPriceSchema.index({ category: 1, state: 1 });
marketPriceSchema.index({ date: -1 });

module.exports = mongoose.model('MarketPrice', marketPriceSchema);
