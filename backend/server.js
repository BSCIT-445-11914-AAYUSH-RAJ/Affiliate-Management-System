const express = require('express');
const session = require('express-session');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const offerRoutes = require('./routes/offers');
const reportRoutes = require('./routes/reports');
const adminRoutes = require('./routes/admin');
const profileRoutes = require('./routes/profile');
const billingRoutes = require('./routes/billing');
const forgotRoutes = require('./routes/forgot');
const contactRoutes = require('./routes/contact');
const postbackRoutes = require('./routes/postback');
const advertiserRoutes = require('./routes/advertisers');
const clickRoutes = require('./routes/clicks');
const ipWhitelistRoutes = require('./routes/ipwhitelist');


const db = require('./db');

db.getConnection()
  .then(() => console.log('Database connected successfully'))
  .catch(err => console.error('Database connection failed:', err));
  



const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Adjust as needed
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // Set to true in production with HTTPS
}));

// Routes
app.use('/api/auth', authRoutes);

app.use('/api/offers', offerRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/forgot', forgotRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/postback', postbackRoutes);
app.use('/api/advertisers', advertiserRoutes);
app.use('/c', clickRoutes);
app.use('/l', clickRoutes); // Assuming same for leads
app.use('/api/ipwhitelist', ipWhitelistRoutes);
app.use('/api/publisher', require('./routes/publisher'));


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});