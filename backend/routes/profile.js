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

// Get profile
router.get('/', authenticate, (req, res) => {
  db.query('SELECT full_name, email, chat_id, payment, postback FROM affiliates WHERE id = ?', [req.userId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results[0]);
  });
});

// Update profile
router.put('/', authenticate, (req, res) => {
  const { full_name, email, chat_id, payment } = req.body;
  db.query('UPDATE affiliates SET full_name = ?, email = ?, chat_id = ?, payment = ? WHERE id = ?',
    [full_name, email, chat_id, payment, req.userId], (err) => {
      if (err) return res.status(500).json({ message: 'Update failed' });
      res.json({ message: 'Profile updated' });
    });
});

module.exports = router;