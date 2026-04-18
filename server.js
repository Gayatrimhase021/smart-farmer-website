const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// ✅ PORT 10000 (as you want)
const PORT = 5001;

// -------------------- HOME ROUTE --------------------
app.get("/", (req, res) => {
    res.send("Smart Farmer Server Running Successfully 🚀");
});

// -------------------- CROPS API --------------------
app.get("/api/crops", (req, res) => {
    try {
        res.json({
            success: true,
            data: [
                { name: "Wheat", price: 2000, market: "Nagpur" },
                { name: "Rice", price: 3000, market: "Pune" },
                { name: "Cotton", price: 5000, market: "Amravati" }
            ]
        });
    } catch (error) {
        res.json({
            success: false,
            message: "Error fetching crops"
        });
    }
});

// -------------------- MARKET API --------------------
app.get("/api/market", (req, res) => {
    res.json({
        success: true,
        data: [
            { name: "Nagpur Market", status: "Active" },
            { name: "Pune Market", status: "Busy" }
        ]
    });
});

// -------------------- WEATHER API --------------------
app.get("/api/weather", (req, res) => {
    res.json({
        success: true,
        data: {
            location: "Nagpur",
            temp: "32°C",
            condition: "Sunny"
        }
    });
});

// -------------------- SCHEMES API --------------------
app.get("/api/schemes", (req, res) => {
    res.json({
        success: true,
        data: [
            { name: "PM Kisan Yojana", benefit: "6000/year" },
            { name: "Crop Insurance", benefit: "Risk Cover" }
        ]
    });
});

// -------------------- REGISTER API --------------------
app.post("/register", (req, res) => {
    try {
        res.json({
            success: true,
            message: "User registered successfully ✅",
            data: req.body
        });
    } catch (error) {
        res.json({
            success: false,
            message: "Registration failed"
        });
    }
});

// -------------------- START SERVER --------------------
app.listen(PORT, () => {
    console.log("Server started on port " + PORT);
});
