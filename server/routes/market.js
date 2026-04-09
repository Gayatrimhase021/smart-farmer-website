// server/routes/market.js
const express = require('express');
const router = express.Router();
const MarketPrice = require('../models/MarketPrice');
const { protect, adminOnly } = require('../middleware/auth');

// @route   GET /api/market
// @desc    Get all market prices (with optional filters: category, state)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, state } = req.query;
    let query = {};

    if (category && category !== 'all') query.category = category;
    if (state && state !== 'all') query.state = state;

    const prices = await MarketPrice.find(query).sort({ category: 1, name: 1 });
    res.json({ success: true, count: prices.length, data: prices });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching market prices.' });
  }
});

// @route   GET /api/market/stats
// @desc    Get summary stats for dashboard
// @access  Public
router.get('/stats', async (req, res) => {
  try {
    const wheat   = await MarketPrice.findOne({ name: 'Wheat' });
    const onion   = await MarketPrice.findOne({ name: 'Onion' });
    const turmeric = await MarketPrice.findOne({ name: 'Turmeric' });
    const count   = await MarketPrice.countDocuments();

    res.json({
      success: true,
      data: {
        wheatMSP:       wheat     ? `₹${wheat.modal.toLocaleString()}` : '₹2,275',
        onionModal:     onion     ? `₹${onion.modal.toLocaleString()}` : '₹2,800',
        turmericSangli: turmeric  ? `₹${turmeric.modal.toLocaleString()}` : '₹14,000',
        mandisTracked:  '500+',
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching stats.' });
  }
});

// @route   POST /api/market
// @desc    Add or update price entry (Admin only)
// @access  Private/Admin
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const price = await MarketPrice.create(req.body);
    res.status(201).json({ success: true, data: price });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// @route   PUT /api/market/:id
// @desc    Update a price entry (Admin only)
// @access  Private/Admin
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const price = await MarketPrice.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!price) return res.status(404).json({ success: false, message: 'Price entry not found.' });
    res.json({ success: true, data: price });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
