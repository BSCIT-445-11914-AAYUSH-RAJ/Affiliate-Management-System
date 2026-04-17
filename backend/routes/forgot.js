const express = require('express');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const db = require('../db');

const router = express.Router();

// Forgot password
router.post('/forgot', (req, res) => {
  const { email } = req.body;
  db.query('SELECT * FROM affiliates WHERE email = ?', [email], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (results.length === 0) return res.status(400).json({ message: 'Email not found' });

    const user = results[0];
    const resetToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    // Send email with reset link
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: { user: 'your_email@gmail.com', pass: 'your_password' }
    });
    const mailOptions = {
      from: 'no_reply@mallucampaign.in',
      to: email,
      subject: 'Password Reset',
      html: `<p>Click <a href="${process.env.DOMAIN}/reset-password?token=${resetToken}">here</a> to reset your password.</p>`
    };
    transporter.sendMail(mailOptions, (error) => {
      if (error) return res.status(500).json({ message: 'Email send failed' });
      res.json({ message: 'Reset email sent' });
    });
  });
});

// Reset password
router.post('/reset', (req, res) => {
  const { token, newPassword } = req.body;
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(400).json({ message: 'Invalid token' });

    const bcrypt = require('bcryptjs');
    bcrypt.hash(newPassword, 10, (err, hash) => {
      if (err) return res.status(500).json({ message: 'Hash error' });
      db.query('UPDATE affiliates SET password = ? WHERE id = ?', [hash, decoded.id], (err) => {
        if (err) return res.status(500).json({ message: 'Update failed' });
        res.json({ message: 'Password reset' });
      });
    });
  });
});

module.exports = router;