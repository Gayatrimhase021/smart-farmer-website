// ============================================================
// server.js — Krishi Darpan (Complete Fixed Version)
// ============================================================

const express = require("express");
const cors    = require("cors");
const mongoose = require("mongoose");
const bcrypt  = require("bcryptjs");
const jwt     = require("jsonwebtoken");
const path    = require("path");

const app = express();

// ── Middleware ──────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ✅ Static files — PUBLIC FOLDER (index.html, css, js)
// हे app.listen च्या आधी लिहा
app.use(express.static(path.join(__dirname, "public")));

// ── MongoDB Connection ──────────────────────────────────────
// Render वर Environment Variable मध्ये MONGO_URI set करा
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/krishidarpan";
const JWT_SECRET = process.env.JWT_SECRET || "krishi_secret_key_123";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Error:", err));

// ── SCHEMAS & MODELS ────────────────────────────────────────

// 1. User (Login / Signup)
const userSchema = new mongoose.Schema({
  fullName:  { type: String, required: true },
  mobile:    { type: String, required: true, unique: true },
  state:     { type: String },
  aadhaar:   { type: String },
  password:  { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model("User", userSchema);

// 2. Scheme Application
const applicationSchema = new mongoose.Schema({
  schemeName:  { type: String, required: true },
  fullName:    { type: String, required: true },
  aadhaar:     { type: String, required: true },
  bankAccount: { type: String, required: true },
  landHolding: { type: Number },
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // optional
  submittedAt: { type: Date, default: Date.now }
});
const Application = mongoose.model("Application", applicationSchema);

// ── AUTH MIDDLEWARE ─────────────────────────────────────────
function authMiddleware(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

// ── ROUTES ──────────────────────────────────────────────────

// HOME
app.get("/", (req, res) => {
  // Static file serve होत असेल तर हे automatically index.html देईल
  // पण तरी fallback म्हणून ठेवा
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ── AUTH ROUTES ─────────────────────────────────────────────

// REGISTER
app.post("/api/auth/register", async (req, res) => {
  try {
    const { fullName, mobile, state, aadhaar, password } = req.body;

    if (!fullName || !mobile || !password)
      return res.status(400).json({ message: "fullName, mobile, password required" });

    const existing = await User.findOne({ mobile });
    if (existing)
      return res.status(400).json({ message: "Mobile number already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ fullName, mobile, state, aadhaar, password: hashed });

    const token = jwt.sign({ id: user._id, fullName: user.fullName }, JWT_SECRET, { expiresIn: "7d" });

    res.json({ success: true, token, user: { fullName: user.fullName, mobile: user.mobile, state: user.state } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// LOGIN
app.post("/api/auth/login", async (req, res) => {
  try {
    const { mobile, password } = req.body;

    const user = await User.findOne({ mobile });
    if (!user)
      return res.status(400).json({ message: "Mobile number not registered" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ message: "Incorrect password" });

    const token = jwt.sign({ id: user._id, fullName: user.fullName }, JWT_SECRET, { expiresIn: "7d" });

    res.json({ success: true, token, user: { fullName: user.fullName, mobile: user.mobile, state: user.state } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── SCHEME APPLICATION ──────────────────────────────────────

// APPLY (MongoDB मध्ये save होईल)
app.post("/api/schemes/apply", async (req, res) => {
  try {
    const { schemeName, fullName, aadhaar, bankAccount, landHolding } = req.body;

    if (!schemeName || !fullName || !aadhaar || !bankAccount)
      return res.status(400).json({ message: "All fields are required" });

    // Token असेल तर userId link करा (optional)
    let userId = null;
    const token = req.headers["authorization"]?.split(" ")[1];
    if (token) {
      try { userId = jwt.verify(token, JWT_SECRET).id; } catch {}
    }

    const application = await Application.create({ schemeName, fullName, aadhaar, bankAccount, landHolding, userId });

    res.json({ success: true, message: "Application saved successfully!", id: application._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all applications (Admin साठी)
app.get("/api/schemes/applications", authMiddleware, async (req, res) => {
  try {
    const apps = await Application.find().sort({ submittedAt: -1 });
    res.json({ success: true, data: apps });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── EXISTING ROUTES ─────────────────────────────────────────

app.get("/api/crops", (req, res) => {
  res.json({
    success: true,
    data: [
      { name: "Wheat",  emoji: "🌾", season: "rabi",   duration: "120 days", water: "Medium", soil: "Loamy",       temp: "10–25°C", fertilizer: "NPK 120:60:40",  msp: "₹2,275/qtl" },
      { name: "Rice",   emoji: "🍚", season: "kharif", duration: "150 days", water: "High",   soil: "Clay",         temp: "22–35°C", fertilizer: "NPK 100:50:50",  msp: "₹2,183/qtl" },
      { name: "Cotton", emoji: "🪻", season: "kharif", duration: "170 days", water: "Medium", soil: "Black Cotton", temp: "25–35°C", fertilizer: "NPK 80:40:80",   msp: "₹7,020/qtl" },
      { name: "Maize",  emoji: "🌽", season: "kharif", duration: "90 days",  water: "Low",    soil: "Sandy Loam",   temp: "18–32°C", fertilizer: "NPK 150:75:75",  msp: "₹2,090/qtl" }
    ]
  });
});

app.get("/api/market", (req, res) => {
  res.json({ success: true, data: [{ name: "Nagpur Market", status: "Active" }, { name: "Pune Market", status: "Busy" }] });
});

app.get("/api/weather", (req, res) => {
  res.json({ success: true, data: { location: "Pune", temp: "30°C", condition: "Sunny" } });
});

app.get("/api/schemes", (req, res) => {
  res.json({ success: true, data: [{ name: "PM Kisan Yojana", benefit: "₹6000/year" }] });
});

// ── CATCH-ALL for pages/ folder ────────────────────────────
// हे SPA-style pages साठी आहे
app.get("/pages/:page", (req, res) => {
  const filePath = path.join(__dirname, "public", "pages", req.params.page);
  res.sendFile(filePath, err => {
    if (err) res.status(404).send("Page not found");
  });
});

// ── START SERVER ────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));