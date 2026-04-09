// server/routes/schemes.js
const express = require('express');
const router = express.Router();
const Scheme = require('../models/Scheme');
const Application = require('../models/Application');
const { protect, adminOnly } = require('../middleware/auth');

// @route   GET /api/schemes
// @desc    Get all active schemes (optional filter by category)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    let query = { isActive: true };
    if (category && category !== 'all') query.category = category;

    const schemes = await Scheme.find(query).sort({ name: 1 });
    res.json({ success: true, count: schemes.length, data: schemes });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching schemes.' });
  }
});

// @route   GET /api/schemes/:id
// @desc    Get single scheme
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme) return res.status(404).json({ success: false, message: 'Scheme not found.' });
    res.json({ success: true, data: scheme });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching scheme.' });
  }
});

// @route   POST /api/schemes/apply
// @desc    Submit a scheme application
// @access  Public (no login required for simplicity; add protect if you want)
router.post('/apply', async (req, res) => {
  try {
    const { fullName, aadhaar, bankAccount, landHolding, schemeName, schemeId, userId } = req.body;

    if (!fullName || !aadhaar || !bankAccount || !landHolding || !schemeName) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    const application = await Application.create({
      user: userId || undefined,
      fullName,
      aadhaar,
      bankAccount,
      landHolding,
      schemeName,
      schemeId: schemeId || undefined,
    });

    res.status(201).json({
      success: true,
      message: '✅ Application submitted! You will be contacted for next steps.',
      applicationId: application._id,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error submitting application.' });
  }
});

// @route   GET /api/schemes/applications/all
// @desc    Get all applications (Admin only)
// @access  Private/Admin
router.get('/applications/all', protect, adminOnly, async (req, res) => {
  try {
    const apps = await Application.find().sort({ submittedAt: -1 });
    res.json({ success: true, count: apps.length, data: apps });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching applications.' });
  }
});

// @route   POST /api/schemes
// @desc    Add new scheme (Admin only)
// @access  Private/Admin
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const scheme = await Scheme.create(req.body);
    res.status(201).json({ success: true, data: scheme });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
