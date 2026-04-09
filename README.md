# 🌾 Krishi Darpan – Farmer Web Portal
### Node.js + Express + MongoDB Backend

---

## 📁 Project Structure

```
krishi-darpan/
├── server/
│   ├── index.js              ← Express app entry point
│   ├── seed.js               ← Seed initial data into MongoDB
│   ├── config/
│   │   └── db.js             ← MongoDB connection
│   ├── models/
│   │   ├── User.js           ← Farmer user schema
│   │   ├── Crop.js           ← Crop info schema
│   │   ├── MarketPrice.js    ← Mandi prices schema
│   │   ├── Scheme.js         ← Govt. schemes schema
│   │   └── Application.js    ← Scheme applications schema
│   ├── routes/
│   │   ├── auth.js           ← Register / Login (JWT)
│   │   ├── crops.js          ← CRUD for crops
│   │   ├── market.js         ← CRUD for mandi prices
│   │   ├── schemes.js        ← Schemes + apply
│   │   └── weather.js        ← Weather data
│   └── middleware/
│       └── auth.js           ← JWT protect + adminOnly
├── public/                   ← Frontend (HTML/CSS/JS)
│   ├── index.html
│   ├── css/
│   ├── js/
│   │   ├── common.js         ← API helper, auth, toast
│   │   ├── layout.js         ← Shared navbar + footer
│   │   ├── crops.js          ← Fetches /api/crops
│   │   ├── weather.js        ← Fetches /api/weather
│   │   ├── market.js         ← Fetches /api/market
│   │   └── schemes.js        ← Fetches /api/schemes
│   └── pages/
│       ├── crops.html
│       ├── weather.html
│       ├── market.html
│       └── schemes.html
├── .env                      ← Environment variables
└── package.json
```

---

## ⚙️ Setup Instructions

### Step 1 – Install Node.js
Download from https://nodejs.org (v18 or higher recommended)

### Step 2 – Install MongoDB
- **Local:** Download from https://www.mongodb.com/try/download/community
- **Cloud (free):** Create account at https://cloud.mongodb.com → free M0 cluster

### Step 3 – Install dependencies
```bash
cd krishi-darpan
npm install
```

### Step 4 – Configure `.env`
Open `.env` and set your MongoDB URI:
```env
# Local MongoDB
MONGO_URI=mongodb://localhost:27017/krishi-darpan

# OR MongoDB Atlas (cloud)
MONGO_URI=mongodb+srv://yourUsername:yourPassword@cluster0.xxxxx.mongodb.net/krishi-darpan

PORT=3000
JWT_SECRET=change_this_to_a_strong_secret_key
```

### Step 5 – Seed the database
```bash
npm run seed
```
This inserts all crops, market prices, and schemes into MongoDB.

### Step 6 – Start the server
```bash
# Production
npm start

# Development (auto-restart on changes)
npm run dev
```

### Step 7 – Open in browser
```
http://localhost:3000
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new farmer | Public |
| POST | `/api/auth/login` | Login with mobile+password | Public |
| GET | `/api/auth/me` | Get current user | 🔒 JWT |
| GET | `/api/crops` | Get all crops (filter: `?season=rabi&search=wheat`) | Public |
| POST | `/api/crops` | Add new crop | 🔒 Admin |
| PUT | `/api/crops/:id` | Update crop | 🔒 Admin |
| DELETE | `/api/crops/:id` | Delete crop | 🔒 Admin |
| GET | `/api/market` | Get all prices (filter: `?category=vegetables&state=maharashtra`) | Public |
| GET | `/api/market/stats` | Summary stats for dashboard | Public |
| POST | `/api/market` | Add price entry | 🔒 Admin |
| GET | `/api/schemes` | Get all schemes (filter: `?category=central`) | Public |
| POST | `/api/schemes/apply` | Submit scheme application | Public |
| GET | `/api/schemes/applications/all` | View all applications | 🔒 Admin |
| GET | `/api/weather?city=nashik` | Get weather for city | Public |

---

## 🔒 Authentication Flow

1. User registers → password is hashed with **bcryptjs** → saved in MongoDB
2. User logs in → JWT token returned → stored in **localStorage**
3. Protected routes require `Authorization: Bearer <token>` header
4. Frontend `common.js` handles token automatically via `apiCall()` helper

---

## 🚀 Deploy to Production

### Option A – Render.com (Free)
1. Push project to GitHub
2. Go to render.com → New Web Service → connect repo
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables in Render dashboard

### Option B – Railway.app
1. Push to GitHub → connect at railway.app
2. Add MongoDB plugin or use MongoDB Atlas URI

### Option C – VPS (DigitalOcean / AWS)
```bash
# Install PM2 for process management
npm install -g pm2
pm2 start server/index.js --name krishi-darpan
pm2 startup
pm2 save
```

---

## 📝 Notes

- **Default password** during registration is set to the mobile number. Add a password field in the signup form for production.
- **Weather data** is currently static mock data. To get real weather, integrate [OpenWeatherMap API](https://openweathermap.org/api) (free tier) — just add `OPENWEATHER_API_KEY` to `.env` and update `server/routes/weather.js`.
- **Admin role:** Manually set `role: "admin"` in MongoDB for admin users using MongoDB Compass or shell.
