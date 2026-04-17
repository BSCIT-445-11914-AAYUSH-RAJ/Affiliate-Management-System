const express = require('express');
const router = express.Router();
const db = require('../db');
const authAffiliate = require('../middleware/authAffiliate');

/*
|--------------------------------------------------------------------------
| 1️⃣ My Offers (Approved)
|--------------------------------------------------------------------------
| GET /api/publisher/offers/approved
*/
router.get('/offers/approved', authAffiliate,async (req, res) => {
  try {
    const affiliateId = req.user.id;

    const [rows] = await db.query(`
      SELECT 
        o.id AS offer_id,
        o.offer_name,
        o.offer_model,
        o.offer_category,
        o.offer_link,
        a.payout_amount,
        a.approval_status
      FROM approvals a
      JOIN offer o ON o.id = a.offer_id
      WHERE a.user_id = ?
        AND a.approval_status = 'approved'
    `, [affiliateId]);

    res.json({
      success: true,
      offers: rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch approved offers' });
  }
});


/*
|--------------------------------------------------------------------------
| 6️⃣ Single Offer Detail (for Tracking Page)
|--------------------------------------------------------------------------
| GET /api/publisher/offers/:id
*/
router.get('/offers/:id',authAffiliate,async (req, res) => {
  try {
    const { id } = req.params;

   
    const affiliateId = req.user.id; // TEMP (replace with req.user.id later)


    const [rows] = await db.query(`
      SELECT 
        o.id,
        o.offer_name,
        o.offer_model,
        o.offer_category,
        o.event,
        o.event2,
        o.event3,
        o.offer_caps,
        o.description,
        o.payment_time,
        a.payout_amount,
        a.approval_status
      FROM approvals a
      JOIN offer o ON o.id = a.offer_id
      WHERE a.user_id = ?
        AND o.id = ?
    `, [affiliateId, id]);

    if (!rows.length) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    res.json(rows[0]); // ✅ JSON ONLY
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch offer detail' });
  }
});



/*
|--------------------------------------------------------------------------
| 2️⃣ New Offers (Not Yet Applied)
|--------------------------------------------------------------------------
| GET /api/publisher/offers/new
*/
router.get('/offers/new/assigned',authAffiliate ,async (req, res) => {
  try {
const affiliateId = req.user.id;

const [rows] = await db.query(`
  SELECT 
    o.id,
    o.offer_name,
    o.offer_category,
    o.offer_model,
    o.event,
    o.event2,
    o.event3,
    o.payout_amount,
    COALESCE(a.approval_status, 'not_apply') AS status
  FROM offer o
  LEFT JOIN approvals a 
    ON o.id = a.offer_id 
    AND a.user_id = ?
`, [affiliateId]);

 
    // 🔥 Map DB fields → UI fields
    const offers = rows.map(o => ({
      id: o.id,
      name: o.offer_name,
      category: o.offer_category,
      model: o.offer_model,
      event: o.event,
      event2: o.event2,
      event3: o.event3,
      payout: o.payout_amount,
       status: o.status ,
    }));

    console.log("Offers",offers)
    res.json({
      success: true,
      offers
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch new offers' });
  }
});


/*
|--------------------------------------------------------------------------
| 3️⃣ Apply / Assign Offer


|--------------------------------------------------------------------------
| POST /api/publisher/offers/apply
*/
router.post('/offers/apply', authAffiliate, async (req, res) => {
  try {
    const affiliateId = req.user.id;

    const { offer_id } = req.body;

    if (!offer_id) {
      return res.status(400).json({ message: 'Offer ID required' });
    }

    // Check if already applied
    const [exists] = await db.query(
      'SELECT id FROM approvals WHERE user_id = ? AND offer_id = ?',
      [affiliateId, offer_id]
    );

    if (exists.length > 0) {
      return res.status(400).json({ message: 'Already applied to this offer' });
    }

    // Get offer auto approval
    const [offerRows] = await db.query(
      'SELECT auto_approval FROM offer WHERE id = ?',
      [offer_id]
    );

    if (offerRows.length === 0) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    console.log('Approval',offerRows )
    const approvalStatus = offerRows[0].auto_approval ? 'approved' : 'pending';

    await db.query(`
      INSERT INTO approvals (user_id, offer_id, approval_status)
      VALUES (?, ?, ?)
    `, [affiliateId, offer_id, approvalStatus]);

    res.json({
      success: true,
      message: approvalStatus === 'approved'
        ? 'Offer auto-approved'
        : 'Offer sent for approval',
      status: approvalStatus
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Offer apply failed' });
  }
});



// Post /api/publisher/offers/apply/:offerId
// router.post('/offers/apply/:offerId',  authAffiliate,async (req, res) => {
//   try {

//     const affiliateId = req.user.id;

//     console.log("Affiliate id", affiliateId);

//     const { offerId } = req.params;
//     // const affiliateId = 75; // TEMP (replace with req.user.id later)

//     if (!offerId) {
//       return res.status(400).json({ message: 'Offer ID required' });
//     }

//     const { offerData } = req.body;

//     if (!offerData) {
//       return res.status(400).json({ message: 'Offer data missing' });
//     }

//     const {
//       name,
//       model,
//       payout,
//       status,
//       event,
//       event2,
//       event3
//     } = offerData;

//     console.log("Offer Data from body:", offerData);

//     // Check duplicate apply
//     const [exists] = await db.query(
//       'SELECT id FROM approvals WHERE user_id = ? AND offer_id = ?',
//       [affiliateId, offerId]
//     );

//     if (exists.length > 0) {
//       return res.status(400).json({ message: 'Already applied to this offer' });
//     }

//     const approvalStatus = status || 'pending';

//     await db.query(
//       `INSERT INTO approvals 
//       (user_id, offer_id, offer_name, approval_status, event, event2, event3, payout_amount, offer_model)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         affiliateId,
//         offerId,
//         name,
//         approvalStatus,
//         event || null,
//         event2 || null,
//         event3 || null,
//         payout,
//         model
//       ]
//     );

//     res.json({
//       success: true,
//       status: approvalStatus,
//       message:
//         approvalStatus === 'approved'
//           ? 'Offer auto-approved'
//           : 'Offer sent for approval'
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Offer apply failed' });
//   }
// });



router.post('/offers/apply/:offerId', authAffiliate, async (req, res) => {
  try {
    const affiliateId = req.user.id;
    const { offerId } = req.params;

    if (!offerId) {
      return res.status(400).json({ message: 'Offer ID required' });
    }

    const { offerData } = req.body;

    if (!offerData) {
      return res.status(400).json({ message: 'Offer data missing' });
    }

    const {
      name,
      model,
      payout,
      event,
      event2,
      event3
    } = offerData;

    // ✅ 1. Check duplicate apply
    const [exists] = await db.query(
      'SELECT id FROM approvals WHERE user_id = ? AND offer_id = ?',
      [affiliateId, offerId]
    );

    if (exists.length > 0) {
      return res.status(400).json({ message: 'Already applied to this offer' });
    }

    // ✅ 2. Get auto_approval from offer table
    const [offerRows] = await db.query(
      'SELECT auto_approval FROM offer WHERE id = ?',
      [offerId]
    );

    if (!offerRows.length) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    const autoApproval = offerRows[0].auto_approval;

    // ✅ 3. Decide status
    const approvalStatus = autoApproval === 'yes' ? 'approved' : 'pending';

    // ✅ 4. Insert into approvals
    await db.query(
      `INSERT INTO approvals 
      (user_id, offer_id, offer_name, approval_status, event, event2, event3, payout_amount, offer_model)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        affiliateId,
        offerId,
        name,
        approvalStatus,
        event || null,
        event2 || null,
        event3 || null,
        payout,
        model
      ]
    );

    // ✅ 5. Dynamic message
    res.json({
      success: true,
      status: approvalStatus,
      message:
        approvalStatus === 'approved'
          ? 'Offer auto-approved'
          : 'Offer sent for approval'
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Offer apply failed' });
  }
});

/*
|--------------------------------------------------------------------------
| 4️⃣ Pending Approval Offers
|--------------------------------------------------------------------------
| GET /api/publisher/offers/pending
*/
router.get('/offers/pending/offers', authAffiliate, async (req, res) => {
  try {
    const affiliateId = req.user.id;
console.log("Affiliast id", affiliateId);
    const [rows] = await db.query(`
      SELECT 
        a.id,
        o.offer_name,
        o.offer_model,
        o.offer_category,
        o.payout_amount,
        a.approval_status
      FROM approvals a
      JOIN offer o ON o.id = a.offer_id
      WHERE a.user_id = ?
        AND a.approval_status = 'pending'
    `, [affiliateId]);

    res.json({
      success: true,
      offers: rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch pending offers' });
  }
});


/*
|--------------------------------------------------------------------------
| 5️⃣ Expired / Deleted Offers
|--------------------------------------------------------------------------
| GET /api/publisher/offers/expired
*/
router.get('/offers/expired', authAffiliate, async (req, res) => {
  try {
    const affiliateId = req.user.id;

    const [rows] = await db.query(`
      SELECT 
        o.id,
        o.offer_name,
        o.offer_category
      FROM approvals a
      JOIN offer o ON o.id = a.offer_id
      WHERE a.user_id = ?
        AND a.approval_status IN ('expired', 'rejected')
    `, [affiliateId]);

    res.json({
      success: true,
      offers: rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch expired offers' });
  }
});

module.exports = router;
