const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const axios = require('axios');
const db = require('../db');
const { sendTelegramMessage } = require('../telegram');

const router = express.Router();


router.get("/verify-email", async (req, res) => {
  try {
    const { token } = req.query;

    if (!token) {
      return res.status(400).send("Invalid token");
    }

    const [user] = await db.query(
      "SELECT id, status FROM advertiser WHERE token = ?",
      [token]
    );

    if (user.length === 0) {
      return res.status(400).send("Invalid or expired token");
    }

    if (user[0].status === 1) {
      return res.send("✅ Email already verified");
    }

    await db.query(
      "UPDATE advertiser SET status = 1 WHERE token = ?",
      [token]
    );

    return res.send("✅ Email verified successfully");

  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
});


router.post('/register', async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword, telegramId, paymentMethod } = req.body;
console.log(req.body);
    // 1. Validation
    if (!fullName || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }
    console.log("Password",password)

    // 2. Check if user exists
    const [existingUser] = await db.execute(
      'SELECT id FROM affiliates WHERE email = ?',
      [email]
    );

    console.log("Existing user",existingUser)

    if (existingUser.length > 0) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);


    console.log('Hashed Password:', hashedPassword);
    // 4. Insert user (status will be FALSE by default)
    const [result] = await db.execute(
      `INSERT INTO affiliates 
       (full_name, email, password, chat_id, payment) 
       VALUES (?, ?, ?, ?, ?)`,
      [fullName, email, hashedPassword, telegramId, paymentMethod]
    );

    console.log('New affiliate ID:', result.insertId);

//     // 5. Notify Admin (Telegram)
//     const message = `
// <b>🆕 New Affiliate Registered</b>
// <b>Name:</b> ${fullName}
// <b>Email:</b> ${email}
// <b>Payment:</b> ${paymentMethod}
// <b>Status:</b> Inactive (Pending Approval)
// `;
//     await sendTelegramMessage(process.env.TELEGRAM_ADMIN_ID, message);

    // // 6. Send Email (User)
    // const transporter = nodemailer.createTransport({
    //   service: 'gmail',
    //   auth: {
    //     user: process.env.MAIL_USER,
    //     pass: process.env.MAIL_PASS
    //   }
    // });

    // await transporter.sendMail({
    //   from: 'no-reply@mallucampaign.in',
    //   to: email,
    //   subject: 'Registration Successful',
    //   html: `
    //     <p>Hi ${fullName},</p>
    //     <p>Your registration was successful.</p>
    //     <p><strong>Your account is pending admin approval.</strong></p>
    //     <p>You will be notified once activated.</p>
    //   `
    // });

    return res.status(201).json({
      message: 'Registration successful. Awaiting admin approval.'
    });

  } catch (error) {
    console.error('Affiliate Register Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
});


// Login
router.post('/login', async (req, res) => {

  try{
      const { email, password } = req.body;
console.log("Req body" , req.body)
   const [isEmailNotMatched] = await  db.query('SELECT * FROM affiliates WHERE email = ?', [email])
    const user = isEmailNotMatched[0];
 
    if (!user) {
  return res.status(404).json({ message: "User not found" });
}
  

    let isMatch = await bcrypt.compare(password, user.password);

    console.log("Ismatch" , isMatch)
   
    if (!isMatch) return res.status(400).json({ message: 'Invalid password' });

    // Get IP and location
    // const ip = req.ip || req.connection.remoteAddress;
    // const locationRes = await axios.get(`http://ip-api.com/json/${ip}`);
    // const location = locationRes.data;

    // Send Telegram alert
    // const message = `<b>New Login\nIP: ${ip}\nLocation: ${location.city}, ${location.regionName}, ${location.country}\nStatus: Success</b>`;
    // await sendTelegramMessage(user.chat_id, message);
   const [userDataValue] = await  db.query('SELECT id,full_name,email,status FROM affiliates WHERE email = ?', [email])
    const userdata = userDataValue[0];

    
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });



const newUserData = { ...userdata, role: "publisher" }
    res.json({ message: 'Login successful', token , user:newUserData });

  }catch(error){
    res.status(404).send("Server Error")
  }


  });


// Logout
router.post('/logout', (req, res) => {
  req.session.destroy();
  res.json({ message: 'Logged out' });
});

module.exports = router;