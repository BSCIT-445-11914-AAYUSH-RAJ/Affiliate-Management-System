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

// Get reports
router.get('/', authenticate, (req, res) => {
  const { from, to } = req.query;
  let query = 'SELECT o.offer_name, COUNT(c.id) as clicks, SUM(c.lead) as leads FROM approvals a JOIN offer o ON a.offer_id = o.id LEFT JOIN conversions c ON c.offer_id = o.id AND c.user_id = a.user_id WHERE a.user_id = ? AND a.approval_status = "approved"';
  let params = [req.userId];

  if (from && to) {
    query += ' AND c.date BETWEEN ? AND ?';
    params.push(from, to);
  }

  query += ' GROUP BY o.id';

  db.query(query, params, (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

module.exports = router;