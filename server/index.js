// server/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

const app = express();

// ===== Connect to MongoDB =====
connectDB();

// ===== Middleware =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== API Routes =====
app.use('/api/auth',    require('./routes/auth'));
app.use('/api/crops',   require('./routes/crops'));
app.use('/api/market',  require('./routes/market'));
app.use('/api/schemes', require('./routes/schemes'));
app.use('/api/weather', require('./routes/weather'));

// ===== Serve Frontend (Static Files) =====
app.use(express.static(path.join(__dirname, '../public')));

// Serve index.html for root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Serve subpages (e.g. /pages/crops.html)
app.get('/pages/:page', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/pages', req.params.page));
});

// ===== 404 Handler =====
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

// ===== Error Handler =====
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server error. Please try again.' });
});

// ===== Start Server =====
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🌾 Krishi Darpan Server running on http://localhost:${PORT}`);
  console.log(`📡 API ready at http://localhost:${PORT}/api`);
  console.log(`🌐 Frontend at http://localhost:${PORT}\n`);
});
