const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const db = require("../db");

router.get("/", async (req, res) => {
  try {
    const { o, a , aff_click_id , sub_aff_id } = req.query; // offer_id, affiliate_id

    console.log("Aff_click_id", aff_click_id)
    console.log("Aff_Sub_id",sub_aff_id);
    if (!o || !a) {
      return res.status(400).send("Invalid tracking link");
    }

    const ip =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket.remoteAddress;

    const userAgent = req.get("User-Agent");
    const clickId = crypto.randomBytes(8).toString("hex");

    console.log("Tracking click → Offer:", o, "Affiliate:", a);
    console.log("Click ID:", clickId);

    // ✅ 1️⃣ Fetch essential offer + approval data
    const validateQuery = `
      SELECT
        o.offer_link,
        o.offer_name,
        o.offer_model,
        ap.payout_amount,
        ap.event
      FROM offer o
      INNER JOIN approvals ap
        ON ap.offer_id = o.id
      WHERE o.id = ?
        AND ap.user_id = ?
        AND ap.approval_status = 'approved'
      LIMIT 1
    `;

    const [rows] = await db.query(validateQuery, [o, a]);

    if (!rows.length) {
      console.log("Invalid or unapproved offer click");
      return res.redirect("http://localhost:5173/invalid-link");
    }

    const {
      offer_link,
      offer_name,
      offer_model,
      payout_amount,
      event
    } = rows[0];

    console.log("Offer validated:", offer_name);
    console.log("Redirect URL before tid replacement:", offer_link);
    console
.log("Payout Amount:", payout_amount);
console.log("Event:", event);
console.log("Offer Model:", offer_model);
console.log("Affiliate ID:", a);


    // ✅ 2️⃣ Replace {tid} in advertiser URL
    const finalRedirectUrl = offer_link.replace("{tid}", clickId);

    // ✅ 3️⃣ Log click (snapshot)
   const insertClick = `
  INSERT INTO conversions
  (
    user_id,
    tid,
    offer_name,
    aff_click_id,
    sub_aff_id,
    ip,
    offer_id,
    event,
    lead,
    date,
    click_time,
    track_time,
    conversion_time
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW(), NULL)
`;

      
        

    await db.query(insertClick, [
  a,                     // user_id (affiliate id)
  clickId,               // tid (internal tracking id)
  offer_name,            // offer_name (from offer table)
  aff_click_id||"",               // aff_click_id (sent to advertiser)
  sub_aff_id|| "",                  // sub_aff_id (optional)
  ip,                    // ip address
  o,                     // offer_id
  "click",               // event
  0,                     // lead (0 = not converted)
  new Date().toISOString().slice(0, 10) // date (YYYY-MM-DD)
]);


    // ✅ 4️⃣ Set cookie (optional)
    res.cookie("click_id", clickId, {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "lax",
      secure: false // local only
    });

    // ✅ 5️⃣ Redirect user
    console.log("Redirecting to:", finalRedirectUrl);
    return res.redirect(finalRedirectUrl);

  } catch (err) {
    console.error("Click tracking error:", err);
    return res.status(500).send("Internal server error");
  }
});

module.exports = router;
