// server/routes/crops.js
const express = require('express');
const router = express.Router();
const Crop = require('../models/Crop');
const { protect, adminOnly } = require('../middleware/auth');

// @route   GET /api/crops
// @desc    Get all crops (with optional filters)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { season, search } = req.query;
    let query = {};

    if (season && season !== 'all') {
      query.season = season;
    }
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    const crops = await Crop.find(query).sort({ name: 1 });
    res.json({ success: true, count: crops.length, data: crops });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching crops.' });
  }
});

// @route   GET /api/crops/:id
// @desc    Get single crop by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const crop = await Crop.findById(req.params.id);
    if (!crop) return res.status(404).json({ success: false, message: 'Crop not found.' });
    res.json({ success: true, data: crop });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching crop.' });
  }
});

// @route   POST /api/crops
// @desc    Add new crop (Admin only)
// @access  Private/Admin
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const crop = await Crop.create(req.body);
    res.status(201).json({ success: true, data: crop });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// @route   PUT /api/crops/:id
// @desc    Update crop (Admin only)
// @access  Private/Admin
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const crop = await Crop.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!crop) return res.status(404).json({ success: false, message: 'Crop not found.' });
    res.json({ success: true, data: crop });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// @route   DELETE /api/crops/:id
// @desc    Delete crop (Admin only)
// @access  Private/Admin
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const crop = await Crop.findByIdAndDelete(req.params.id);
    if (!crop) return res.status(404).json({ success: false, message: 'Crop not found.' });
    res.json({ success: true, message: 'Crop deleted successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error deleting crop.' });
  }
});

module.exports = router;
