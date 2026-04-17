const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('../db');

const router = express.Router();

// Middleware to check auth
const authenticate = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'No token provided' });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid token' });
    req.userId = decoded.id;
    next();
  });
};

// Get approved offers for user
router.get('/', authenticate, (req, res) => {
  db.query('SELECT o.* FROM approvals a JOIN offer o ON a.offer_id = o.id WHERE a.user_id = ? AND a.approval_status = "approved"',
    [req.userId], (err, results) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json(results);
    });
});

// Update postback
router.put('/postback', authenticate, (req, res) => {
  const { url } = req.body;
  db.query('UPDATE affiliates SET postback = ? WHERE id = ?', [url, req.userId], (err) => {
    if (err) return res.status(500).json({ message: 'Update failed' });
    res.json({ message: 'Postback updated' });
  });
});

// Get offer details
router.get('/:id', authenticate, (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM offer WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results[0]);
  });
});

// Get offer reports
router.get('/:id/reports', authenticate, (req, res) => {
  const { id } = req.params;
  const { from, to } = req.query;
  let query = 'SELECT * FROM conversions WHERE offer_id = ? AND user_id = ?';
  let params = [id, req.userId];

  if (from && to) {
    query += ' AND date BETWEEN ? AND ?';
    params.push(from, to);
  }

  db.query(query, params, (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

module.exports = router;