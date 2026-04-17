const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('../db');

const router = express.Router();

const authenticate = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'No token provided' });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid token' });
    req.userId = decoded.id;
    next();
  });
};

// Get billing/invoices
router.get('/', authenticate, (req, res) => {
  db.query('SELECT * FROM invoice WHERE user_id = ?', [req.userId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

// Create invoice (for payout request)
router.post('/', authenticate, (req, res) => {
  const { offer_name, offer_id, leads, amount } = req.body;
  db.query('INSERT INTO invoice (user_id, offer_name, offer_id, leads, amount, status) VALUES (?, ?, ?, ?, ?, ?)',
    [req.userId, offer_name, offer_id, leads, amount, 'pending'], (err) => {
      if (err) return res.status(500).json({ message: 'Invoice creation failed' });
      res.json({ message: 'Invoice created' });
    });
});

module.exports = router;