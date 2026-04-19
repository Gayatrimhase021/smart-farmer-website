const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// HOME
app.get("/", (req, res) => {
  res.send("🌾 Krishi Darpan Server Running 🚀");
});

// CROPS
app.get("/api/crops", (req, res) => {
  res.json({
    success: true,
    data: [
      { name: "Wheat", price: 2000, market: "Nagpur" },
      { name: "Rice", price: 3000, market: "Pune" },
      { name: "Cotton", price: 5000, market: "Amravati" }
    ]
  });
});

// MARKET
app.get("/api/market", (req, res) => {
  res.json({
    success: true,
    data: [
      { name: "Nagpur Market", status: "Active" },
      { name: "Pune Market", status: "Busy" }
    ]
  });
});

// WEATHER
app.get("/api/weather", (req, res) => {
  res.json({
    success: true,
    data: {
      location: "Pune",
      temp: "30°C",
      condition: "Sunny"
    }
  });
});

// SCHEMES
app.get("/api/schemes", (req, res) => {
  res.json({
    success: true,
    data: [
      { name: "PM Kisan Yojana", benefit: "₹6000/year" },
      { name: "Crop Insurance", benefit: "Risk Cover" }
    ]
  });
});

// REGISTER
app.post("/register", (req, res) => {
  res.json({
    success: true,
    message: "User registered successfully",
    data: req.body
  });
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
