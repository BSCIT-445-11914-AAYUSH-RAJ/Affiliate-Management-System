# Affiliate Management Backend (Node.js)

This is a Node.js backend recreation of the original PHP-based affiliate management system. It provides RESTful APIs for affiliate registration, login, offer management, reporting, admin functions, and more.

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Update `.env` with your credentials:
   - DB_HOST, DB_USER, DB_PASSWORD, DB_NAME (set to root/root for local MySQL)
   - TELEGRAM_BOT_TOKEN, TELEGRAM_ADMIN_ID, etc.
   - JWT_SECRET, SESSION_SECRET
   - Update Gmail credentials in routes for email sending.

3. **Database**:
   - Import the SQL dump: `mysql -u root -proot u343190882_Affiliate < u343190882_Affiliate.sql`
   - Ensure MySQL is running.

4. **Run Server**:
   ```bash
   cd backend
   npm start
   ```
   Server runs on http://localhost:3000

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register`: Register affiliate (body: name, email, password, confirm_password, chat_id, payment)
- `POST /login`: Login (body: email, password) → Returns JWT token
- `POST /logout`: Logout

### Offers (`/api/offers`)
- `GET /`: Get approved offers (Auth required)
- `PUT /postback`: Update postback URL (body: url)

### Reports (`/api/reports`)
- `GET /`: Get conversion reports (?from=YYYY-MM-DD&to=YYYY-MM-DD)

### Admin (`/api/admin`)
- `GET /approve-aff/:id`: Approve affiliate
- `GET /pay/:id`: Mark payment paid
- `GET /affiliates`: List affiliates
- `PUT /affiliates/:id`: Update affiliate status (body: status)
- `GET /offers`: List offers
- `POST /offers`: Add offer (body: offer_name, offer_model, payout_amount, event, event2, offer_category)
- `PUT /offers/:id`: Update offer
- `DELETE /offers/:id`: Delete offer
- `GET /approvals`: List approvals
- `POST /approvals`: Add approval (body: user_id, offer_id, event, event2, payout_amount, offer_model)
- `GET /conversions`: List conversions
- `GET /invoices`: List invoices

### Profile (`/api/profile`)
- `GET /`: Get profile
- `PUT /`: Update profile (body: full_name, email, chat_id, payment)

### Billing (`/api/billing`)
- `GET /`: Get invoices
- `POST /`: Create invoice (body: offer_name, offer_id, leads, amount)

### Forgot Password (`/api/forgot`)
- `POST /forgot`: Send reset email (body: email)
- `POST /reset`: Reset password (body: token, newPassword)

### Contact (`/api/contact`)
- `POST /`: Send contact message (body: name, email, message)

### Postback (`/api/postback`)
- `GET /`: Receive conversion (query: aff_click_id, sub_aff_id, offerid, event_name, ip)

## Features Implemented
- User authentication with JWT and sessions
- Password hashing (bcrypt), with support for legacy plain passwords
- Telegram notifications for login, approvals, payments
- Email sending for registration, contact, password reset
- CRUD operations for affiliates, offers, approvals, invoices
- Conversion logging and reporting
- Admin management tools

## What's Left
- **Frontend**: No UI created. Original PHP files have HTML. Need to build a frontend (e.g., React) to consume these APIs.
- **Postback Mapping**: The postback receiver assumes user_id=1; needs logic to map aff_click_id to actual user_id (e.g., from conversions table).
- **Email Credentials**: Update nodemailer configs with real Gmail app password.
- **Testing**: APIs not fully tested; use Postman for validation.
- **Deployment**: Not configured for production (e.g., PM2, Docker).
- **Additional Logic**: Some PHP files (e.g., expired.php, newly_assigned.php) may have specific features not covered. Review and add if needed.
- **Security**: Add rate limiting, input validation middleware.
- **IP Geolocation**: Login uses ip-api.com; ensure it's reliable.

## Original PHP Logic Coverage
- Core backend logic recreated: auth, offers, reports, admin, profile, billing, contact, postback.
- Notifications and emails replicated.
- Database schema matches.

For issues or additions, check the routes files.