# 🚀 Subscription Tracker API Setup Checklist

## ✅ Required Configurations

### 1. Gmail Email Setup
- [ ] Enable 2-Factor Authentication on Gmail
- [ ] Generate Gmail App Password (16 characters)
- [ ] Update `config/nodemailer.js` with your email: `youremail@gmail.com`
- [ ] Update `.env.development.local` with your app password

### 2. Environment Variables (.env.development.local)
```bash
PORT=5500
NODE_ENV="development"
SERVER_URL="http://localhost:5500"

# Database (already configured)
DB_url="mongodb+srv://missioniitadvance:1234@cluster0.a5ch7ns.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

# JWT Auth (update with secure secret)
JWT_SECRET="your-super-secure-jwt-secret-at-least-32-characters-long"
JWT_EXPIRES_IN="1d"

# Arcjet API (already configured)
ARCJET_API_KEY="ajkey_01jyraw0njfcfavtpsb450q4k0"
ARCJET_ENV="development"

# Upstash (for email workflows)
QSTASH_URL="https://qstash.upstash.io"
QSTASH_TOKEN="your-actual-qstash-token"

# Gmail Configuration
EMAIL_PASSWORD="your-16-character-gmail-app-password"
```

### 3. Upstash Setup (Optional but Recommended)
- [ ] Create account at https://upstash.com/
- [ ] Create QStash project
- [ ] Get QStash token and URL
- [ ] Update environment variables

## 🧪 Testing Steps

### 1. Start the Server
```bash
npm run dev
```
Expected output:
```
Subscription Tracker listening on port 5500
MongoDB Connected... in environment development
```

### 2. Test Authentication
```bash
# Register a new user
POST http://localhost:5500/api/v1/auth/sign-up
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### 3. Test Subscription Creation (with Email Trigger)
```bash
# Create subscription (use token from sign-up response)
POST http://localhost:5500/api/v1/subscription
Authorization: Bearer your-jwt-token
Content-Type: application/json

{
  "name": "Netflix Premium",
  "price": 15.99,
  "currency": "USD",
  "frequency": "monthly",
  "category": "entertainment",
  "startDate": "2025-01-20T00:00:00.000Z",
  "paymentMethod": "Credit Card"
}
```

### 4. Test Upcoming Renewals
```bash
GET http://localhost:5500/api/v1/subscription/upcoming-renewals?days=30
Authorization: Bearer your-jwt-token
```

## 🚨 Common Issues & Solutions

### Issue 1: Email Not Sending
**Solution**: 
- Verify Gmail App Password is correct (16 characters)
- Check that 2FA is enabled on Gmail
- Update `config/nodemailer.js` with your actual email

### Issue 2: Workflow Errors
**Solution**: 
- Upstash credentials might be missing
- For development, workflows will log errors but won't break the API
- Email reminders require valid Upstash setup

### Issue 3: Database Connection Failed
**Solution**: 
- Check MongoDB connection string
- Ensure network access is allowed
- Verify database credentials

### Issue 4: JWT Token Issues
**Solution**: 
- Use a strong JWT_SECRET (at least 32 characters)
- Include "Bearer " prefix in Authorization header
- Check token expiration

## 📋 API Endpoints Summary

### Authentication
- POST `/api/v1/auth/sign-up` - Register user
- POST `/api/v1/auth/sign-in` - Login user
- POST `/api/v1/auth/sign-out` - Logout user

### Users
- GET `/api/v1/users` - Get all users
- GET `/api/v1/users/:id` - Get user by ID
- POST `/api/v1/users` - Create user
- PUT `/api/v1/users/:id` - Update user
- DELETE `/api/v1/users/:id` - Delete user

### Subscriptions
- GET `/api/v1/subscription` - Get all subscriptions
- GET `/api/v1/subscription/upcoming-renewals` - Get upcoming renewals
- GET `/api/v1/subscription/user/:id` - Get user's subscriptions
- GET `/api/v1/subscription/:id` - Get subscription by ID
- POST `/api/v1/subscription` - Create subscription (triggers email workflow)
- PUT `/api/v1/subscription/:id` - Update subscription
- PUT `/api/v1/subscription/:id/cancel` - Cancel subscription
- DELETE `/api/v1/subscription/:id` - Delete subscription

### Workflows
- POST `/api/v1/workflows/subscription/reminder` - Handle email reminders

## 🎯 Next Steps After Setup

1. **Test all endpoints** using Postman or similar tool
2. **Set up production environment** with secure credentials
3. **Configure domain** for production deployment
4. **Set up monitoring** for email delivery
5. **Add frontend integration** if needed

## 📞 Support

If you encounter issues:
1. Check the console logs for detailed error messages
2. Verify all environment variables are set correctly
3. Test email configuration separately
4. Ensure database connectivity