# 📱 Digital Invoicing SaaS Platform

A mobile-first digital invoicing platform designed for independent delivery drivers and contractors.

## 🚀 Features

- **Authentication**: Email-based registration with JWT tokens
- **Invoice Management**: Create, edit, and manage invoices with photo attachments
- **Client Profiles**: Manage client information and billing details
- **PDF Generation**: Professional invoice PDFs with embedded photos
- **Email Automation**: Automated invoice delivery to clients
- **Payment Processing**: Stripe integration for subscription billing
- **Analytics Dashboard**: Track invoices, revenue, and metrics
- **Mobile-First Design**: Responsive design optimized for mobile devices

## 🛠️ Technology Stack

### Frontend
- React.js 18
- Tailwind CSS
- React Router
- Axios
- React Query
- Zustand (State Management)

### Backend
- Node.js
- Express.js
- MySQL
- JWT Authentication
- Bcrypt
- Multer (File Upload)
- Nodemailer (Email)
- PDFKit (PDF Generation)
- Stripe API

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- MySQL 8+
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd invoice
```

2. **Install dependencies**
```bash
npm run install:all
```

3. **Configure environment variables**

Create `.env` files in both `frontend` and `backend` directories (see `.env.example` files)

4. **Setup database**
```bash
cd backend
npm run db:setup
```

5. **Start development servers**
```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 🗂️ Project Structure

```
invoice/
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── store/         # State management
│   │   ├── utils/         # Utility functions
│   │   └── App.jsx
│   └── package.json
├── backend/               # Node.js backend
│   ├── src/
│   │   ├── controllers/  # Route controllers
│   │   ├── models/       # Database models
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Custom middleware
│   │   ├── utils/        # Utility functions
│   │   └── server.js
│   └── package.json
└── package.json          # Root package.json
```

## 🔒 Security

- Password hashing with bcrypt
- JWT token authentication
- SQL injection prevention
- XSS protection
- CORS configuration
- Rate limiting
- File upload validation

## 📝 API Documentation

API documentation available at: http://localhost:5000/api-docs (Swagger)

## 🧪 Testing

```bash
# Run frontend tests
cd frontend && npm test

# Run backend tests
cd backend && npm test
```

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
Ensure all production environment variables are set before deployment.

## 📄 License

MIT License

## 👥 Support

For support, email support@invoicingsaas.com
# nfc_flutter
