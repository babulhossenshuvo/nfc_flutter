# 🚀 Quick Start Guide - Invoicing SaaS Platform

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **MySQL** (v8 or higher)
- **npm** or **yarn**

## Installation Steps

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

### 2. Setup MySQL Database

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE invoicing_saas;

# Exit MySQL
exit;
```

### 3. Configure Environment Variables

#### Backend Configuration
Create `backend/.env` file (copy from `.env.example`):

```bash
cd backend
# Copy environment file
# Edit the .env file with your settings:
# - Set DB_PASSWORD to your MySQL password
# - Update other settings as needed
```

**Important environment variables:**
- `DB_PASSWORD`: Your MySQL root password
- `JWT_SECRET`: Change to a secure random string
- `JWT_REFRESH_SECRET`: Change to a different secure random string
- `EMAIL_USER` & `EMAIL_PASSWORD`: Your email credentials (for sending invoices)

#### Frontend Configuration
Create `frontend/.env.local` with:
```
VITE_API_URL=http://localhost:5000/api/v1
```

### 4. Setup Database Tables

```bash
# From the backend directory
cd backend
npm run db:setup
```

This will create all the necessary tables and insert default subscription plans.

### 5. Start the Application

#### Option A: Start Everything Together (Recommended)
```bash
# From the root directory
npm run dev
```

This will start both frontend and backend concurrently.

#### Option B: Start Separately
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

### 6. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/health

## Default Accounts

After setup, you can createanew account:
1. Go to http://localhost:5173/register
2. Fill in registration form
3. You'll get a 14-day free trial automatically

## Testing the Application

### Create Your First Invoice

1. **Register/Login** to your account
2. **Add a Client**:
   - Go to Clients → Add Client
   - Fill in client details
   - Save

3. **Create Invoice**:
   - Go to Invoices → Create Invoice
   - Select your client
   - Add line items
   - Set amounts and tax
   - Create invoice

4. **Send Invoice**:
   - View the invoice
   - Click "Send Invoice"
   - Invoice will be emailed to the client

## Project Structure

```
invoice/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── config/         # Database & configuration
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Auth, validation, upload
│   │   ├── routes/         # API routes
│   │   ├── scripts/        # Database setup
│   │   ├── utils/          # Helpers (PDF, email, JWT)
│   │   └── server.js       # Entry point
│   └── package.json
│
├── frontend/               # React/Vite application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── layouts/       # Page layouts
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── store/         # State management
│   │   ├── App.jsx        # Main app
│   │   └── main.jsx       # Entry point
│   └── package.json
│
└── package.json           # Root package.json
```

## Features Implemented

### ✅ Core Features
- User authentication (Register/Login)
- Invoice management (Create, View, Edit, Delete)
- Client management
- PDF generation  
- Email sending
- Dashboard with analytics
- Mobile-responsive design

### ✅ Security
- JWT authentication
- Password hashing (bcrypt)
- Input validation
- SQL injection prevention
- CORS configuration
- Rate limiting

### ✅ Database
- Complete schema with relationships
- Soft deletes for invoices
- Audit logging
- Email tracking

## Troubleshooting

### Database Connection Failed
- Check MySQL is running: `mysql --version`
- Verify credentials in `backend/.env`
- Ensure database exists: `SHOW DATABASES;`

### Port Already in Use
- Change ports in environment files:
  - Backend: `PORT=5000` in `backend/.env`
  - Frontend: Update `vite.config.js`

### Email Sending Fails
- Configure valid SMTP credentials
- For Gmail: Enable "App Passwords"
- Check firewall/network settings

### React Build Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm cache clean --force`

## Next Steps

### Email Configuration
For production email sending:
1. Use SendGrid or AWS SES
2. Update `backend/.env` with your credentials
3. Verify sender domain

### Production Deployment
1. Build frontend: `cd frontend && npm run build`
2. Setup environment variables on server
3. Use PM2 or similar for backend process management
4. Setup reverse proxy (Nginx)
5. Enable HTTPS with SSL certificate

### Payment Integration
To enable Stripe subscriptions:
1. Get Stripe API keys from stripe.com
2. Add keys to `backend/.env`
3. Implement subscription flow in frontend

## Support

For issues or questions:
- Check the README.md for detailed documentation
- Review code comments
- Check console/terminal for error messages

## License

MIT License - Feel free to use for personal or commercial projects!
