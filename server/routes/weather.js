// server/routes/weather.js
// Note: This uses static mock data. 
// To get REAL weather, replace with OpenWeatherMap API:
// https://openweathermap.org/api (free tier available)
// Just set OPENWEATHER_API_KEY in your .env

const express = require('express');
const router = express.Router();

const weatherData = {
  shrirampur: { city: 'Shrirampur, Maharashtra', temp: 30, feels: 33, humidity: 62, wind: 14, desc: 'Partly Cloudy', icon: '⛅', rain: '10%', uv: 7, visibility: 10 },
  nashik:     { city: 'Nashik, Maharashtra',     temp: 27, feels: 29, humidity: 55, wind: 12, desc: 'Clear Sky',      icon: '☀️', rain: '5%',  uv: 8, visibility: 15 },
  pune:       { city: 'Pune, Maharashtra',        temp: 29, feels: 31, humidity: 58, wind: 18, desc: 'Hazy',           icon: '🌤️', rain: '8%',  uv: 7, visibility: 8  },
  nagpur:     { city: 'Nagpur, Maharashtra',      temp: 35, feels: 39, humidity: 42, wind: 20, desc: 'Hot & Sunny',    icon: '🌞', rain: '2%',  uv: 10, visibility: 20 },
  mumbai:     { city: 'Mumbai, Maharashtra',      temp: 32, feels: 37, humidity: 78, wind: 22, desc: 'Humid & Cloudy', icon: '🌫️', rain: '25%', uv: 5, visibility: 5  },
  delhi:      { city: 'Delhi',                    temp: 22, feels: 20, humidity: 45, wind: 16, desc: 'Foggy',          icon: '🌁', rain: '3%',  uv: 4, visibility: 4  },
  aurangabad: { city: 'Aurangabad, Maharashtra',  temp: 31, feels: 34, humidity: 50, wind: 11, desc: 'Sunny',          icon: '☀️', rain: '4%',  uv: 9, visibility: 18 },
};

const forecast = [
  { day: 'Today', icon: '⛅', high: 30, low: 22, rain: '10%' },
  { day: 'Sun',   icon: '☀️', high: 32, low: 23, rain: '5%' },
  { day: 'Mon',   icon: '🌦️', high: 28, low: 21, rain: '40%' },
  { day: 'Tue',   icon: '🌧️', high: 26, low: 20, rain: '70%' },
  { day: 'Wed',   icon: '🌦️', high: 27, low: 21, rain: '45%' },
  { day: 'Thu',   icon: '⛅', high: 29, low: 22, rain: '15%' },
  { day: 'Fri',   icon: '☀️', high: 31, low: 23, rain: '5%'  },
];

const agroTips = [
  { icon: '💧', title: 'Irrigation Advisory',   text: 'Soil moisture is adequate. No irrigation needed for the next 2 days. Schedule drip irrigation for Day 3 morning.' },
  { icon: '🌱', title: 'Sowing Conditions',     text: 'Good conditions for Rabi crop sowing. Soil temperature is optimal at 18–22°C. Ideal for wheat and mustard.' },
  { icon: '🐛', title: 'Pest Alert',             text: 'Low risk of fungal disease this week. Continue preventive spray of copper fungicide on susceptible crops.' },
  { icon: '🌾', title: 'Harvest Advisory',       text: 'Dry weather for next 3 days — ideal window for harvesting mature Rabi crops. Start early morning harvest.' },
];

// @route   GET /api/weather?city=nashik
// @desc    Get weather for a city
// @access  Public
router.get('/', (req, res) => {
  const city = (req.query.city || 'shrirampur').toLowerCase().trim();
  const data = weatherData[city] || {
    ...weatherData.shrirampur,
    city: city.charAt(0).toUpperCase() + city.slice(1),
  };

  res.json({
    success: true,
    data: {
      current: data,
      forecast,
      agroTips,
    },
  });
});

module.exports = router;
