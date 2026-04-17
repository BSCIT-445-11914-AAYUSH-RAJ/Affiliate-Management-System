const express = require('express');
const db = require('../db');
const crypto = require('crypto');
const router = express.Router();
const dns = require("dns/promises");
const nodemailer = require("nodemailer");
const generateToken = () => crypto.randomUUID();


// Get all advertisers
router.get('/all', async (req, res) => {
  try {
    const [results] = await db.query('SELECT * FROM advertiser');

    res.json(results);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
});



router.get('/:email', (req, res) => {

  const {email} = req.params;
  db.query('SELECT * FROM advertiser WHERE email = ?', [email], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});







// 🔹 Mail config
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "aayushr300@gmail.com",
    pass: "fuowmpuklaoipfyg",
  },
});

// 🔹 Send verification email
const sendVerificationEmail = async (email, token) => {
  const link = `http://localhost:3000/api/auth/verify-email?token=${token}`;

  await transporter.sendMail({
    from: "aayushr300@gmail.com",
    to: email,
    subject: "Verify your email",
    html: `
      <h2>Email Verification</h2>
      <p>Click below to verify your account:</p>
      <a href="${link}">${link}</a>
    `,
  });
};

// 🔹 CREATE ROUTE
router.post("/", async (req, res) => {
  try {
    const { advertiser, email } = req.body;

    // ✅ Basic validation
    if (!advertiser || !email) {
      return res.status(400).json({
        success: false,
        message: "Advertiser and email are required",
      });
    }

    // ✅ Email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // ✅ Domain check (real email check basic)
    const domain = email.split("@")[1];
    try {
      const mx = await dns.resolveMx(domain);
      if (!mx || mx.length === 0) throw new Error();
    } catch {
      return res.status(400).json({
        success: false,
        message: "Email domain does not exist",
      });
    }

    // ✅ Duplicate check
    const [existing] = await db.query(
      "SELECT id FROM advertiser WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    // ✅ Generate token
    const token = generateToken();

    // ✅ Insert (status = 0 → not verified)
    await db.query(
      "INSERT INTO advertiser (advertiser, email, token, status) VALUES (?, ?, ?, ?)",
      [advertiser, email, token, '0']
    );

    // ✅ Send verification email
    await sendVerificationEmail(email, token);

    return res.status(201).json({
      success: true,
      message: "Advertiser created. Please verify your email.",
    });

  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});





router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { advertiser, email } = req.body;

    console.log("Id:", id);

    // ✅ Validate ID
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID",
      });
    }

    // ✅ Check if advertiser exists
    const [existing] = await db.query(
      "SELECT advertiser, email FROM advertiser WHERE id = ?",
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Advertiser not found",
      });
    }

    // ✅ Email validation (if provided)
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: "Invalid email format",
        });
      }

      // ✅ Duplicate check (excluding current id)
      const [duplicate] = await db.query(
        "SELECT id FROM advertiser WHERE email = ? AND id != ?",
        [email, id]
      );

      if (duplicate.length > 0) {
        return res.status(409).json({
          success: false,
          message: "Email already in use",
        });
      }
    }

    // ✅ Use existing values if not provided
    const newAdvertiser = advertiser || existing[0].advertiser;
    const newEmail = email || existing[0].email;

    // ✅ Update query
    const [result] = await db.query(
      "UPDATE advertiser SET advertiser = ?, email = ? WHERE id = ?",
      [newAdvertiser, newEmail, id]
    );

    return res.status(200).json({
      success: true,
      message: "Advertiser updated successfully",
      data: {
        id,
        advertiser: newAdvertiser,
        email: newEmail,
      },
      affectedRows: result.affectedRows,
    });

  } catch (err) {
    console.error("Update Error:", err);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

router.put("/status/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // ✅ get status from frontend

    console.log("Id:", id);
    console.log("Status:", status);

    // ✅ Validate status
    if (!['0', '1', '2'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    // ✅ Update status
    const [result] = await db.query(
      "UPDATE advertiser SET status = ? WHERE id = ?",
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Advertiser not found",
      });
    }

    return res.json({
      success: true,
      message: "Status updated successfully",
    });

  } catch (err) {
    console.error("Error updating status:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});


// Delete advertiser
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    console.log("DELETE ID:", id);

    // ✅ Validate ID
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID",
      });
    }

    // ✅ Check if advertiser exists
    const [existing] = await db.query(
      "SELECT id FROM advertiser WHERE id = ?",
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Advertiser not found",
      });
    }

    // ✅ Delete advertiser
    const [result] = await db.query(
      "DELETE FROM advertiser WHERE id = ?",
      [id]
    );

    return res.json({
      success: true,
      message: "Advertiser deleted successfully",
      affectedRows: result.affectedRows,
    });

  } catch (err) {
    console.error("Delete Error:", err);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

module.exports = router;