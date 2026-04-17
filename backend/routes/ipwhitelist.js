const express = require('express');
const db = require('../db');

const router = express.Router();

// Assume an ip_whitelist table, add if not in SQL
// For now, placeholder

// Get whitelisted IPs
router.get('/', (req, res) => {
  // db.query('SELECT * FROM ip_whitelist', ...)
  res.json({ message: 'IP whitelist not implemented yet' });
});

// Add IP
router.post('/', (req, res) => {
  const { ip } = req.body;
  // db.query('INSERT INTO ip_whitelist (ip) VALUES (?)', [ip])
  res.json({ message: 'IP added (placeholder)' });
});

module.exports = router;