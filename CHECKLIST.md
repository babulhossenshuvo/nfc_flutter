# ✅ Setup Checklist - Invoicing SaaS Platform

Follow this checklist to get your invoicing platform up and running!

## 📋 Pre-Setup Checklist

- [ ] Node.js 18+ installed (`node --version`)
- [ ] MySQL 8+ installed (`mysql --version`)
- [ ] npm installed (`npm --version`)
- [ ] All dependencies installed ✅ (Already done!)

## 🗄️ Database Setup

- [ ] MySQL server is running
- [ ] Create database:
  ```bash
  mysql -u root -p
  CREATE DATABASE invoicing_saas;
  exit;
  ```
- [ ] Test database connection:
  ```bash
  mysql -u root -p invoicing_saas
  ```

## ⚙️ Backend Configuration

- [ ] Open `backend/.env` file
- [ ] Set `DB_PASSWORD` to your MySQL password
- [ ] Change `JWT_SECRET` to a secure random string
- [ ] Change `JWT_REFRESH_SECRET` to a different secure string
- [ ] (Optional) Configure email settings:
  - Set `EMAIL_USER` (your Gmail address)
  - Set `EMAIL_PASSWORD` (Gmail App Password)
  - To create Gmail App Password: https://support.google.com/accounts/answer/185833

### Email Setup (Optional but Recommended)

For Gmail:
- [ ] Enable 2-Step Verification on your Google Account
- [ ] Generate an App Password:
  1. Go to Google Account → Security
  2. Under "Signing in to Google", click "App passwords"
  3. Generate password for "Mail" on "Other"
  4. Copy the 16-character password
  5. Paste into `EMAIL_PASSWORD` in .env

## 🏗️ Database Tables Setup

- [ ] Run database setup script:
  ```bash
  cd backend
  npm run db:setup
  ```
- [ ] Verify success message: "Database setup completed successfully!"

## 🚀 Start Application

### Option 1: Start Everything Together (Recommended)
- [ ] From root directory:
  ```bash
  npm run dev
  ```

### Option 2: Start Separately
- [ ] Terminal 1 - Start Backend:
  ```bash
  cd backend
  npm run dev
  ```
- [ ] Terminal 2 - Start Frontend:
  ```bash
  cd frontend
  npm run dev
  ```

## 🌐 Verify Application is Running

- [ ] Backend running at: http://localhost:5000
- [ ] Frontend running at: http://localhost:5173
- [ ] Check backend health: http://localhost:5000/health
- [ ] Should see: `{"success": true, "message": "Server is running"}`

## 🎯 Test the Application

### 1. User Registration
- [ ] Go to http://localhost:5173/register
- [ ] Fill in registration form:
  - Full Name
  - Email (use a real email for testing)
  - Phone (optional)
  - Password (min 8 chars with uppercase, lowercase, number, special char)
- [ ] Click "Create Account"
- [ ] Should redirect to Dashboard
- [ ] Verify you see welcome message with your name

### 2. Create a Client
- [ ] Click "Clients" in sidebar
- [ ] Click "Add Client" button
- [ ] Fill in client details:
  - Name: "Test Client Inc."
  - Email: "client@test.com"
  - Billing Email: "billing@test.com"
  - Phone, Address, etc.
  - Payment Terms: "Net 30"
- [ ] Click "Create Client"
- [ ] Should redirect to client list
- [ ] Verify client appears in the list

### 3. Create an Invoice
- [ ] Click "Invoices" in sidebar
- [ ] Click "Create Invoice" button
- [ ] Fill in invoice details:
  - Select the client you just created
  - Set invoice date (today's date)
  - Add line items:
    - Description: "Delivery Service"
    - Quantity: 5
    - Rate: 50.00
  - Add more items if desired
  - Set tax rate if applicable
  - Add notes if desired
- [ ] Click "Create Invoice"
- [ ] Should redirect to invoice detail page
- [ ] Verify all details are correct

### 4. View Invoice
- [ ] On invoice detail page, check:
  - Invoice number (e.g., INV-2026-001)
  - Status badge shows "draft"
  - Client information displayed
  - Line items shown correctly
  - Totals calculated correctly

### 5. Send Invoice (Optional - requires email setup)
- [ ] Click "Send Invoice" button
- [ ] Confirm email was sent (check console/logs)
- [ ] Status should change to "sent"

### 6. Check Dashboard
- [ ] Click "Dashboard" in sidebar
- [ ] Verify stats are shown:
  - Total Invoices
  - Total Revenue
  - Status breakdown
- [ ] All numbers should match your data

### 7. Test Profile
- [ ] Click "Profile" in sidebar
- [ ] Update your information
- [ ] Click "Save Changes"
- [ ] Verify success message

## ✨ Success Criteria

All these should work:
- [  ] ✅ User can register
- [ ] ✅ User can login
- [ ] ✅ Dashboard shows correctly
- [ ] ✅ Can create clients
- [ ] ✅ Can view client list
- [ ] ✅ Can create invoices
- [ ] ✅ Can view invoice list
- [ ] ✅ Can view invoice details
- [ ] ✅ Calculations are correct
- [ ] ✅ Profile updates work
- [ ] ✅ Can logout and login again

## 🐛 Troubleshooting

### Backend won't start
- [ ] Check MySQL is running
- [ ] Verify database exists
- [ ] Check `.env` file has correct credentials
- [ ] Check port 5000 is available

### Frontend won't start
- [ ] Check port 5173 is available
- [ ] Clear node_modules and reinstall:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

### Database connection error
- [ ] Verify MySQL credentials in `.env`
- [ ] Test MySQL connection:
  ```bash
  mysql -u root -p
  ```

### Can't create invoice
- [ ] Make sure you created a client first
- [ ] Check browser console for errors
- [ ] Check backend terminal for errors

### Email not sending
- [ ] Email is optional for testing
- [ ] Check email credentials in `.env`
- [ ] For Gmail, ensure App Password is used
- [ ] Check backend logs for email errors

## 📚 Next Steps After Setup

Once everything works:

1. **Customize**:
   - [ ] Add your company logo
   - [ ] Customize colors in Tailwind config
   - [ ] Update email templates

2. **Production Prep**:
   - [ ] Setup production database
   - [ ] Configure production environment variables
   - [ ] Setup SendGrid or AWS SES for emails
   - [ ] Add Stripe keys for payments

3. **Deploy**:
   - [ ] Build frontend: `cd frontend && npm run build`
   - [ ] Deploy backend to hosting service
   - [ ] Setup reverse proxy (Nginx)
   - [ ] Configure SSL certificate

## 🎉 Congratulations!

If you've checked all items, your invoicing platform is fully operational!

Need help? Check:
- PROJECT_SUMMARY.md - Complete feature list
- QUICKSTART.md - Detailed setup guide
- README.md - Full documentation

**Happy Invoicing! 🚀**
