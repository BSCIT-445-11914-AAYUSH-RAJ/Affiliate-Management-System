const express = require('express');
const db = require('../db');

const router = express.Router();

// Receive postback
router.get('/', (req, res) => {
  const { aff_click_id, sub_aff_id, offerid, event_name, ip } = req.query;

  // Find user by aff_click_id (assuming it's stored or mapped)
  // In original, aff_click_id might be tid or something. Need to map.

  // For simplicity, assume aff_click_id is user_id or find from conversions.

  // Insert conversion
  db.query('INSERT INTO conversions (user_id, tid, offer_name, aff_click_id, sub_aff_id, ip, offer_id, event, lead, date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [1, 'tid', 'offer', aff_click_id, sub_aff_id, ip, offerid, event_name, 1, new Date().toISOString().split('T')[0]], (err) => {
      if (err) return res.status(500).json({ message: 'Insert failed' });
      res.json({ message: 'Conversion logged' });
    });
});

module.exports = router;