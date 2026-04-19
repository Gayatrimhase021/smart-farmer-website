// server/routes/crops.js
const express = require('express');
const router = express.Router();
const Crop = require('../models/Crop');

// @route   GET /api/crops
// @desc    Get all crops
router.get('/', async (req, res) => {
  try {
    const crops = await Crop.find();

    // ✅ जर DB empty असेल तर sample data दे
    if (!crops || crops.length === 0) {
      return res.json({
        success: true,
        data: [
          {
            name: "Wheat",
            season: "rabi",
            water: "Medium",
            duration: "120 days",
            temp: "15-25°C",
            soil: "Loamy",
            msp: "₹2275",
            fertilizer: "120",
            emoji: "🌾"
          },
          {
            name: "Rice",
            season: "kharif",
            water: "High",
            duration: "150 days",
            temp: "20-30°C",
            soil: "Clay",
            msp: "₹2183",
            fertilizer: "150",
            emoji: "🌱"
          },
          {
            name: "Maize",
            season: "kharif",
            water: "Medium",
            duration: "100 days",
            temp: "20-27°C",
            soil: "Sandy Loam",
            msp: "₹2090",
            fertilizer: "100",
            emoji: "🌽"
          },
          {
            name: "Cotton",
            season: "annual",
            water: "Low",
            duration: "180 days",
            temp: "21-30°C",
            soil: "Black Soil",
            msp: "₹6620",
            fertilizer: "80",
            emoji: "🧶"
          }
        ]
      });
    }

    // ✅ DB मध्ये data असेल तर तोच दे
    res.json({ success: true, data: crops });

  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching crops.' });
  }
});

module.exports = router;
