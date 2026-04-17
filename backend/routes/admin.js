const express = require('express');
const db = require('../db');
const { sendTelegramMessage } = require('../telegram');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();



// Register
router.post('/register', async (req, res) => {
  const {firstName,lastName, email, phone ,  password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: 'Email and password required' });

  db.query(
    'SELECT id FROM admin WHERE email = ?',
    [email],
    async (err, results) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      if (results.length > 0)
        return res.status(400).json({ message: 'Email already registered' });

      const hashedPassword = await bcrypt.hash(password, 10);

      db.query(
        'INSERT INTO admin (first_name , last_name , email,phone_number, password) VALUES (?, ?, ?, ?, ?)',
        [firstName, lastName, email, phone, hashedPassword],
        async (err, result) => {
          if (err)
            return res.status(500).json({ message: 'Registration failed' });

          // Telegram alert (NO PASSWORD)
          const message = `<b>New Admin Registered</b>\nEmail: ${email}`;
          await sendTelegramMessage(process.env.TELEGRAM_ADMIN_ID, message);

          res.json({ message: 'Admin registered successfully' });
        }
      );
    }
  );
});


// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate request
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    // 2. Fetch admin from DB
    const [rows] = await db.execute(
      'SELECT * FROM admin WHERE email = ? LIMIT 1',
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const admin = rows[0];

    // 3. Verify password
    const isPasswordValid = await bcrypt.compare(password, admin.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // 4. Generate JWT
    const token = jwt.sign(
      { id: admin.id, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    // 5. Success response
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        fullName: [admin.first_name, admin.last_name]
          .filter(Boolean)
          .join(' '),
        phone: admin.phone_number
      }
    });

  } catch (error) {
    console.error('Admin login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});



// Get all affiliates
// Get all affiliates (async/await)
router.get('/affiliates', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, full_name, email, payment, status FROM affiliates');

    res.status(200).json({
      success: true,
      total: rows.length,
      affiliates: rows
    });

  } catch (error) {
    console.error('Get affiliates error:', error);
    res.status(500).json({ message: 'Database error' });
  }
});

// Update affiliate status
// Update affiliate status (async/await)
router.put('/affiliates/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  // Validate status
  // 1: pending, 2: approved, 3: rejected, 4: banned
  if (![0, 1, 2, 4].includes(status)) {
    return res.status(400).json({ message: 'Invalid status value' });
  }

  try {
    const [result] = await db.query(
      'UPDATE affiliates SET status = ? WHERE id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Affiliate not found' });
    }

    res.status(200).json({ message: 'Status updated successfully' });

  } catch (error) {
    console.error('Update affiliate error:', error);
    res.status(500).json({ message: 'Update failed' });
  }
});




// Get all pending affiliates (status = 0)
router.get('/pending-affiliates', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id,email,full_name,status FROM affiliates'
    );

    res.status(200).json({
      success: true,
      total: rows.length,
      affiliates: rows
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Database error' });
  }
});



// Approve affiliate (async/await)
router.get('/approve-aff/:id', async (req, res) => {
  const { id } = req.params;

  try {


    // 1. Update status
    const [updateResult] = await db.query(
      'UPDATE affiliates SET status = 1 WHERE id = ?',
      [id]
    );

    if (updateResult.affectedRows === 0) {
      return res.status(404).json({ message: 'Affiliate not found' });
    }

    // 2. Fetch affiliate details
    const [rows] = await db.query(
      'SELECT * FROM affiliates WHERE id = ?',
      [id]
    );

    const user = rows[0];

    // 3. Send Telegram notification
    const message = `
<b>✅ Account Approved</b>

👤 Name: ${user.full_name}
📧 Email: ${user.email}
🟢 Status: Approved
    `;

    if (user.chat_id) {
      await sendTelegramMessage(user.chat_id, message);
    }

    res.status(200).json({ message: 'Affiliate approved successfully' });

  } catch (error) {
    console.error('Approve affiliate error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});


// Reject affiliate (async/await)
router.get('/reject-aff/:id', async (req, res) => {
  const { id } = req.params;

  try {
    console.log('Rejecting affiliate with ID:', id);

    // 1. Update status to rejected
    const [updateResult] = await db.query(
      'UPDATE affiliates SET status = 2 WHERE id = ?',
      [id]
    );

    if (updateResult.affectedRows === 0) {
      return res.status(404).json({ message: 'Affiliate not found' });
    }

    // 2. Fetch affiliate details
    const [rows] = await db.query(
      'SELECT * FROM affiliates WHERE id = ?',
      [id]
    );

    const user = rows[0];

    // 3. Send Telegram notification
    const message = `
<b>❌ Account Rejected</b>

👤 Name: ${user.full_name}
📧 Email: ${user.email}
🔴 Status: Rejected

If you have questions, please contact support.
    `;

    if (user.chat_id) {
      await sendTelegramMessage(user.chat_id, message);
    }

    res.status(200).json({ message: 'Affiliate rejected successfully' });

  } catch (error) {
    console.error('Reject affiliate error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});


// Pay invoice
router.get('/pay/:id', (req, res) => {
  const { id } = req.params;
  db.query('UPDATE invoice SET status = "paid" WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ message: 'Payment failed' });

    db.query('SELECT i.*, a.full_name, a.chat_id FROM invoice i JOIN affiliates a ON i.user_id = a.id WHERE i.id = ?', [id], (err, results) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      const invoice = results[0];
      const message = `<b>Payment Initiated\nName: ${invoice.full_name}\nOffer: ${invoice.offer_name}\nAmount: ₹${invoice.amount}\nStatus: Paid</b>`;
      sendTelegramMessage(invoice.chat_id, message);
      res.json({ message: 'Paid' });
    });
  });
});




router.get('/offers', async (req, res) => {
  try {
    const [offers] = await db.query('SELECT * FROM offer');

    res.json({
      success: true,
      count: offers.length,
      offers
    });
  } catch (error) {
    console.error('Error fetching offers:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch offers'
    });
  }
});



// Add offer
router.post('/offers/create', async (req, res) => {
  try {
    const {
      name,
      model,
      link,
      category,
      payout,
      payment_time,
      event,
      event2,
      event3,
      auto_approve,
      caps,
      discr,
      advertiser,
      singlepay,
      singleip,
      selfrefer
    } = req.body;

    console.log("Received offer data:", req.body);

    const sql = `
      INSERT INTO offer (
        offer_name,
        offer_model,
        offer_link,
        offer_category,
        payout_amount,
        payment_time,
        event,
        event2,
        event3,
        auto_approval,
        offer_caps,
        description,
        advertiser,
        single_payment,
        single_ip_restriction,
        self_referral_restriction
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      name,
      model,
      link,
      category,
      payout,
      payment_time,
      event,
      event2,
      event3,
      auto_approve,
      caps,
      discr,
      advertiser,
      singlepay,
      singleip,
      selfrefer
    ];

    await db.query(sql, values);

    res.json({ message: 'Offer added successfully' });
  } catch (error) {
    console.error('Insert failed:', error);
    res.status(500).json({ message: 'Insert failed' });
  }
});



// Update offer
router.put('/offers/update/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      model,
      payout,
      event,
      event2,
      category
    } = req.body;

    const sql = `
      UPDATE offer SET
        offer_name = ?,
        offer_model = ?,
        payout_amount = ?,
        event = ?,
        event2 = ?,
        offer_category = ?
      WHERE id = ?
    `;

    const values = [
      name,
      model,
      payout,
      event,
      event2,
      category,
      id
    ];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    res.json({ message: 'Offer updated successfully' });
  } catch (error) {
    console.error('Update failed:', error);
    res.status(500).json({ message: 'Update failed' });
  }
});



router.get('/offers/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      'Select * from offer where id = ?',
      [id]
    );

    if (result.length === 0) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    res.json({ offer: result[0] });
  } catch (error) {
    console.error('Order Fetching issue:', error);
    res.status(500).json({ message: 'Fetching id by failed' });
  }
});

// Delete offer
router.delete('/offers/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      'DELETE FROM offer WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    res.json({ message: 'Offer deleted successfully' });
  } catch (error) {
    console.error('Delete failed:', error);
    res.status(500).json({ message: 'Delete failed' });
  }
});


router.get('/approvals', async (req, res) => {
  try {
    const { status } = req.query;

    let query = `
      SELECT 
        a.id,
        a.user_id,
        a.offer_id,
        a.offer_name,
        a.approval_status,
        a.payout_amount,
        a.offer_model,
        af.full_name
      FROM approvals a
      JOIN affiliates af ON a.user_id = af.id
    `;

    const params = [];

    // ✅ filter
    if (status) {
      query += ` WHERE a.approval_status = ?`;
      params.push(status);
    }

    // ✅ sort by latest
    query += ` ORDER BY a.id DESC`;

    const [results] = await db.query(query, params);

    res.json({
      success: true,
      count: results.length,
      approvals: results
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

// Add approval
router.post('/approvals', (req, res) => {
  const { 
    user_id, 
    offer_id, 
    event, 
    event2, 
    payout_amount, 
    offer_model,
    approval_status // 👈 ADD THIS
  } = req.body;

  const status = approval_status || 'pending'; // default pending

  db.query(
    `INSERT INTO approvals 
    (user_id, offer_id, approval_status, event, event2, payout_amount, offer_model) 
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [user_id, offer_id, status, event, event2, payout_amount, offer_model],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Insert failed' });
      }
      res.json({ message: 'Approval added', status });
    }
  );
});


router.post('/approve/:id', async (req, res) => {
  try {
    const { id } = req.params;

    console.log("Approve API hit:", id);

    const [result] = await db.query(
      'UPDATE approvals SET approval_status = ? WHERE id = ?',
      ['approved', id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Approval not found' });
    }

    res.json({
      success: true,
      message: 'Approved successfully',
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: 'Update failed',
    });
  }
});


router.post('/reject/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      'UPDATE approvals SET approval_status = ? WHERE id = ?',
      ['rejected', id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Approval not found' });
    }

    res.json({
      success: true,
      message: 'Rejected successfully',
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: 'Update failed',
    });
  }
});

// Get conversions
router.get('/conversions', (req, res) => {
  db.query('SELECT c.*, a.full_name FROM conversions c JOIN affiliates a ON c.user_id = a.id', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

// Get invoices
router.get('/invoices', (req, res) => {
  db.query('SELECT i.*, a.full_name FROM invoice i JOIN affiliates a ON i.user_id = a.id', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

// Get active affiliates
router.get('/affiliates/active', (req, res) => {
  db.query('SELECT * FROM affiliates WHERE status = "approved"', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

// Get pending affiliates
router.get('/affiliates/pending', (req, res) => {
  db.query('SELECT * FROM affiliates WHERE status = "false"', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

// Get banned affiliates
router.get('/affiliates/banned', (req, res) => {
  db.query('SELECT * FROM affiliates WHERE status = "banned"', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

// Get expired offers (placeholder, assume date-based)
router.get('/offers/expired', (req, res) => {
  // db.query('SELECT * FROM offer WHERE expiry < NOW()')
  res.json({ message: 'Expired offers not implemented' });
});

// Bulk approve affiliates
router.post('/affiliates/bulk-approve', (req, res) => {
  const { ids } = req.body; // array of ids
  if (!Array.isArray(ids)) return res.status(400).json({ message: 'IDs must be array' });

  const placeholders = ids.map(() => '?').join(',');
  db.query(`UPDATE affiliates SET status = 'approved' WHERE id IN (${placeholders})`, ids, (err) => {
    if (err) return res.status(500).json({ message: 'Bulk update failed' });
    res.json({ message: 'Bulk approved' });
  });
});

// Trash (placeholder for deleted items)
router.get('/trash', (req, res) => {
  // Assume a deleted flag or separate table
  res.json({ message: 'Trash not implemented' });
});

// Get postback of specific affiliate
router.get('/affiliates/:id/postback', (req, res) => {
  const { id } = req.params;
  db.query('SELECT id, full_name, email, postback FROM affiliates WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (results.length === 0) return res.status(404).json({ message: 'Affiliate not found' });
    res.json(results[0]);
  });
});

// Get all postbacks (all affiliates postback URLs)
router.get('/postbacks/all', (req, res) => {
  db.query('SELECT id, full_name, email, postback FROM affiliates WHERE postback IS NOT NULL AND postback != ""', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

// Update affiliate postback
router.put('/affiliates/:id/postback', (req, res) => {
  const { id } = req.params;
  const { postback } = req.body;
  
  if (!postback) return res.status(400).json({ message: 'Postback URL required' });
  
  db.query('UPDATE affiliates SET postback = ? WHERE id = ?', [postback, id], (err) => {
    if (err) return res.status(500).json({ message: 'Update failed' });
    res.json({ message: 'Postback updated successfully' });
  });
});

module.exports = router;