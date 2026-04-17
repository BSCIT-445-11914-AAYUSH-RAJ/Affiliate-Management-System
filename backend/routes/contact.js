const express = require('express');
const nodemailer = require('nodemailer');

const router = express.Router();

// Contact form
router.post('/', (req, res) => {
  const { name, email, message } = req.body;

  const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: { user: 'your_email@gmail.com', pass: 'your_password' }
  });
  const mailOptions = {
    from: email,
    to: 'admin@offershubs.in',
    subject: 'Contact Form',
    html: `<p>Name: ${name}</p><p>Email: ${email}</p><p>Message: ${message}</p>`
  };
  transporter.sendMail(mailOptions, (error) => {
    if (error) return res.status(500).json({ message: 'Email send failed' });
    res.json({ message: 'Message sent' });
  });
});

module.exports = router;