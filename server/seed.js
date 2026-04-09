// server/seed.js
// Run with: npm run seed
require('dotenv').config();
const connectDB = require('./config/db');
const Crop = require('./models/Crop');
const MarketPrice = require('./models/MarketPrice');
const Scheme = require('./models/Scheme');

const crops = [
  { name: 'Wheat',         emoji: '🌾', season: 'rabi',   duration: '120 days',  water: 'Medium', soil: 'Loamy',        temp: '10–25°C', fertilizer: 'NPK 120:60:40',   msp: '₹2,275/qtl' },
  { name: 'Rice',          emoji: '🍚', season: 'kharif', duration: '150 days',  water: 'High',   soil: 'Clay',          temp: '22–35°C', fertilizer: 'NPK 100:50:50',   msp: '₹2,183/qtl' },
  { name: 'Maize',         emoji: '🌽', season: 'kharif', duration: '90 days',   water: 'Low',    soil: 'Sandy Loam',    temp: '18–32°C', fertilizer: 'NPK 150:75:75',   msp: '₹2,090/qtl' },
  { name: 'Cotton',        emoji: '🪻', season: 'kharif', duration: '170 days',  water: 'Medium', soil: 'Black Cotton',  temp: '25–35°C', fertilizer: 'NPK 80:40:80',    msp: '₹7,020/qtl' },
  { name: 'Soyabean',      emoji: '🫛', season: 'kharif', duration: '110 days',  water: 'Medium', soil: 'Black Loamy',   temp: '25–30°C', fertilizer: 'NPK 30:60:40',    msp: '₹4,600/qtl' },
  { name: 'Sugarcane',     emoji: '🎋', season: 'annual', duration: '12 months', water: 'High',   soil: 'Loamy',         temp: '20–40°C', fertilizer: 'NPK 250:115:115', msp: '₹315/qtl'   },
  { name: 'Onion',         emoji: '🧅', season: 'rabi',   duration: '100 days',  water: 'Medium', soil: 'Sandy Loam',    temp: '13–24°C', fertilizer: 'NPK 100:50:50',   msp: 'Market price' },
  { name: 'Mustard',       emoji: '🌼', season: 'rabi',   duration: '110 days',  water: 'Low',    soil: 'Sandy Loam',    temp: '7–25°C',  fertilizer: 'NPK 80:40:40',    msp: '₹5,650/qtl' },
  { name: 'Gram/Chickpea', emoji: '🫘', season: 'rabi',   duration: '100 days',  water: 'Low',    soil: 'Loamy',         temp: '15–25°C', fertilizer: 'NPK 40:60:40',    msp: '₹5,440/qtl' },
  { name: 'Turmeric',      emoji: '🟡', season: 'kharif', duration: '240 days',  water: 'High',   soil: 'Red Loamy',     temp: '20–30°C', fertilizer: 'NPK 60:50:120',   msp: 'Market price' },
  { name: 'Groundnut',     emoji: '🥜', season: 'kharif', duration: '120 days',  water: 'Medium', soil: 'Sandy Loam',    temp: '25–30°C', fertilizer: 'NPK 20:60:40',    msp: '₹6,377/qtl' },
  { name: 'Potato',        emoji: '🥔', season: 'rabi',   duration: '90 days',   water: 'Medium', soil: 'Loamy',         temp: '15–25°C', fertilizer: 'NPK 120:80:120',  msp: 'Market price' },
  { name: 'Bajra',         emoji: '🌿', season: 'kharif', duration: '80 days',   water: 'Low',    soil: 'Sandy',         temp: '27–35°C', fertilizer: 'NPK 80:40:40',    msp: '₹2,500/qtl' },
  { name: 'Arhar (Tur)',   emoji: '🫙', season: 'kharif', duration: '150 days',  water: 'Low',    soil: 'Sandy Loam',    temp: '18–30°C', fertilizer: 'NPK 20:60:40',    msp: '₹7,000/qtl' },
  { name: 'Jowar',         emoji: '🌱', season: 'kharif', duration: '110 days',  water: 'Low',    soil: 'Loamy',         temp: '25–35°C', fertilizer: 'NPK 80:40:40',    msp: '₹3,180/qtl' },
  { name: 'Barley',        emoji: '🍺', season: 'rabi',   duration: '100 days',  water: 'Low',    soil: 'Sandy Loam',    temp: '7–20°C',  fertilizer: 'NPK 60:30:20',    msp: '₹1,735/qtl' },
];

const marketPrices = [
  // Vegetables
  { name: 'Onion',        category: 'vegetables', mandi: 'Nashik APMC', state: 'maharashtra', modal: 2800, min: 2400, max: 3200, prev: 2435 },
  { name: 'Tomato',       category: 'vegetables', mandi: 'Pune Market', state: 'maharashtra', modal: 1800, min: 1400, max: 2200, prev: 2100 },
  { name: 'Potato',       category: 'vegetables', mandi: 'Agra Mandi',  state: 'up',          modal: 1200, min: 1000, max: 1400, prev: 1200 },
  { name: 'Garlic',       category: 'vegetables', mandi: 'Neemuch',     state: 'mp',          modal: 8500, min: 7500, max: 9500, prev: 8200 },
  { name: 'Ginger',       category: 'vegetables', mandi: 'Nizamabad',   state: 'maharashtra', modal: 6200, min: 5500, max: 7000, prev: 6500 },
  { name: 'Green Chilli', category: 'vegetables', mandi: 'Amravati',    state: 'maharashtra', modal: 4500, min: 3800, max: 5200, prev: 3900 },
  { name: 'Cauliflower',  category: 'vegetables', mandi: 'Jalandhar',   state: 'punjab',      modal: 800,  min: 600,  max: 1000, prev: 950  },
  { name: 'Cabbage',      category: 'vegetables', mandi: 'Ludhiana',    state: 'punjab',      modal: 600,  min: 500,  max: 800,  prev: 600  },
  // Cereals
  { name: 'Wheat',        category: 'cereals', mandi: 'Khanna Mandi', state: 'punjab',      modal: 2275, min: 2100, max: 2450, prev: 2275 },
  { name: 'Rice (Paddy)', category: 'cereals', mandi: 'Karnal',       state: 'haryana',     modal: 2183, min: 2050, max: 2300, prev: 2183 },
  { name: 'Maize',        category: 'cereals', mandi: 'Gulbarga',     state: 'maharashtra', modal: 2090, min: 1950, max: 2200, prev: 2000 },
  { name: 'Soyabean',     category: 'cereals', mandi: 'Indore',       state: 'mp',          modal: 4600, min: 4400, max: 4900, prev: 4500 },
  { name: 'Gram',         category: 'cereals', mandi: 'Sehore',       state: 'mp',          modal: 5440, min: 5200, max: 5700, prev: 5440 },
  { name: 'Arhar (Tur)',  category: 'cereals', mandi: 'Latur',        state: 'maharashtra', modal: 7000, min: 6600, max: 7500, prev: 6500 },
  { name: 'Moong',        category: 'cereals', mandi: 'Jaipur',       state: 'maharashtra', modal: 7755, min: 7500, max: 8100, prev: 7800 },
  { name: 'Urad',         category: 'cereals', mandi: 'Nagpur',       state: 'maharashtra', modal: 6950, min: 6600, max: 7200, prev: 6800 },
  // Oilseeds
  { name: 'Mustard',   category: 'oilseeds', mandi: 'Alwar',      state: 'maharashtra', modal: 5650,  min: 5400,  max: 5900,  prev: 5500  },
  { name: 'Groundnut', category: 'oilseeds', mandi: 'Rajkot',     state: 'maharashtra', modal: 6377,  min: 6100,  max: 6700,  prev: 6200  },
  { name: 'Cotton',    category: 'oilseeds', mandi: 'Akola',      state: 'maharashtra', modal: 7020,  min: 6800,  max: 7500,  prev: 7100  },
  { name: 'Sunflower', category: 'oilseeds', mandi: 'Kalaburagi', state: 'maharashtra', modal: 5800,  min: 5500,  max: 6100,  prev: 5700  },
  { name: 'Turmeric',  category: 'oilseeds', mandi: 'Sangli',     state: 'maharashtra', modal: 14000, min: 12500, max: 15800, prev: 12000 },
  { name: 'Cumin',     category: 'oilseeds', mandi: 'Unjha',      state: 'maharashtra', modal: 22000, min: 20000, max: 24000, prev: 21000 },
  { name: 'Coriander', category: 'oilseeds', mandi: 'Kota',       state: 'maharashtra', modal: 8500,  min: 7800,  max: 9200,  prev: 8700  },
  { name: 'Sesame',    category: 'oilseeds', mandi: 'Gondal',     state: 'maharashtra', modal: 18000, min: 16500, max: 19500, prev: 17500 },
];

const schemes = [
  {
    name: 'PM Kisan Samman Nidhi', icon: '💰', category: 'central',
    badge: 'badge-central', badgeLabel: 'Central Govt.',
    desc: 'Direct income support of ₹6,000 per year in three equal installments to all farmer families across India.',
    amount: '₹6,000/year',
    eligibility: ['Landholding farmer families', 'Valid Aadhaar card', 'Bank account linked with Aadhaar', 'Not in income tax bracket'],
  },
  {
    name: 'PM Fasal Bima Yojana', icon: '🛡️', category: 'insurance',
    badge: 'badge-central', badgeLabel: 'Insurance Scheme',
    desc: 'Comprehensive crop insurance providing financial support to farmers suffering crop loss due to unforeseen events.',
    amount: '2% premium for Kharif crops',
    eligibility: ['Notified crop growers', '1.5% premium for Rabi crops', 'Both loanee and non-loanee farmers'],
  },
  {
    name: 'Kisan Credit Card (KCC)', icon: '💳', category: 'central',
    badge: 'badge-central', badgeLabel: 'Central Govt.',
    desc: 'Short-term credit for cultivation and farm expenses at subsidized interest rates of just 4%.',
    amount: 'Up to ₹3 Lakh at 4% interest',
    eligibility: ['All farmers including sharecroppers', 'Tenant farmers', 'Self Help Groups', 'Joint Liability Groups'],
  },
  {
    name: 'PM Kisan Maan Dhan Yojana', icon: '👴', category: 'central',
    badge: 'badge-central', badgeLabel: 'Central Govt.',
    desc: 'Voluntary pension scheme for small and marginal farmers providing ₹3,000 monthly pension at age 60.',
    amount: '₹3,000/month pension',
    eligibility: ['Age between 18–40 years', 'Small and marginal farmers', 'Land up to 2 hectares', 'Monthly contribution: ₹55 to ₹200'],
  },
  {
    name: 'Soil Health Card Scheme', icon: '🌱', category: 'central',
    badge: 'badge-central', badgeLabel: 'Central Govt.',
    desc: 'Provides soil health cards with recommendations on nutrients and fertilizers for individual farms.',
    amount: 'Free Soil Testing',
    eligibility: ['All farmers can apply', 'Visit nearest soil testing lab', 'Valid for 3 years', 'Recommendations for all crops'],
  },
  {
    name: 'PM Krishi Sinchayee Yojana', icon: '💧', category: 'central',
    badge: 'badge-central', badgeLabel: 'Central Govt.',
    desc: '"Har Khet Ko Pani" — ensuring water access to every agricultural field through micro-irrigation.',
    amount: '55% subsidy on drip/sprinkler',
    eligibility: ['All farmers eligible', 'Small & marginal: extra 45% subsidy', 'Valid land documents required'],
  },
  {
    name: 'Namo Shetkari Mahasanman (MH)', icon: '🌾', category: 'state',
    badge: 'badge-state', badgeLabel: 'Maharashtra State',
    desc: 'Maharashtra state scheme providing additional ₹6,000/year to farmers enrolled in PM Kisan.',
    amount: '₹6,000/year (additional)',
    eligibility: ['Enrolled in PM Kisan', 'Maharashtra resident farmer', 'Valid 7/12 extract', 'Aadhaar-linked bank account'],
  },
  {
    name: 'Magel Tyala Shettale Yojana', icon: '🏊', category: 'state',
    badge: 'badge-state', badgeLabel: 'Maharashtra State',
    desc: 'Individual farm pond scheme providing subsidy for rainwater storage ponds on your farm.',
    amount: '₹50,000 to ₹75,000 subsidy',
    eligibility: ['Minimum 0.6 hectares land', 'Maharashtra resident', 'Apply via online portal', 'Agriculture dept. approval'],
  },
  {
    name: 'eNAM – National Agriculture Market', icon: '📱', category: 'central',
    badge: 'badge-open', badgeLabel: 'Digital Platform',
    desc: 'Online trading portal for agricultural commodities enabling farmers to sell produce to buyers across India.',
    amount: 'Free Registration',
    eligibility: ['Any farmer can register', 'Mobile number & Aadhaar needed', 'FSSAI compliant produce', 'Access via eNAM app or website'],
  },
];

const seed = async () => {
  await connectDB();

  console.log('🗑️  Clearing old data...');
  await Crop.deleteMany();
  await MarketPrice.deleteMany();
  await Scheme.deleteMany();

  console.log('🌱 Seeding crops...');
  await Crop.insertMany(crops);

  console.log('📈 Seeding market prices...');
  await MarketPrice.insertMany(marketPrices);

  console.log('🏛️  Seeding schemes...');
  await Scheme.insertMany(schemes);

  console.log('✅ Database seeded successfully!');
  process.exit(0);
};

seed().catch(err => {
  console.error('❌ Seed error:', err);
  process.exit(1);
});
