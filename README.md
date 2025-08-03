# 💳 Subscription Tracker - Full Stack Application

A modern, full-stack subscription management system built with Node.js, Express, MongoDB, and vanilla JavaScript. Track all your subscriptions, get renewal reminders, and manage your spending with a beautiful, responsive web interface.

![Subscription Tracker](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🌟 Live Demo

**Frontend**: [http://localhost:5500](http://localhost:5500) (after setup)
**API Documentation**: Available in `test-api.http`

## ✨ Key Features

### 🔐 **Authentication & Security**
- JWT-based authentication with secure token management
- Password hashing with bcryptjs
- Rate limiting and bot protection via Arcjet
- Input validation and sanitization

### 💳 **Subscription Management**
- Complete CRUD operations for subscriptions
- Support for multiple currencies (USD, EUR, GBP)
- Various billing frequencies (daily, weekly, monthly, yearly)
- Category-based organization
- Subscription status tracking (active, cancelled, expired)

### 📧 **Automated Email Notifications**
- Smart email reminders (7, 5, 2, 1 days before renewal)
- Professional HTML email templates
- Upstash workflow integration for background jobs
- Gmail SMTP integration

### 📊 **Analytics & Insights**
- Real-time spending analytics
- Interactive charts and visualizations
- Upcoming renewals timeline
- Monthly/yearly spending calculations

### 🎨 **Modern Web Interface**
- Responsive design for all devices
- Beautiful gradient UI with smooth animations
- Toast notifications for user feedback
- Modal forms for seamless interactions
- Chart.js integration for data visualization

## Features

- 🔐 **User Authentication** - Sign up, sign in, and sign out functionality
- 👥 **User Management** - CRUD operations for user accounts
- 📊 **Subscription Management** - Track, create, update, and cancel subscriptions
- 🔔 **Renewal Notifications** - Get upcoming subscription renewals
- 🛡️ **JWT Authentication** - Secure API endpoints with JSON Web Tokens
- 🍪 **Cookie Support** - Session management with cookies
- 🗄️ **MongoDB Integration** - Persistent data storage with Mongoose ODM

## 📸 Screenshots

### Dashboard
![Dashboard](https://via.placeholder.com/800x400/667eea/ffffff?text=Dashboard+View)
*Modern dashboard with real-time statistics and spending analytics*

### Subscription Management
![Subscriptions](https://via.placeholder.com/800x400/764ba2/ffffff?text=Subscription+Grid)
*Beautiful card-based subscription management interface*

### Mobile Responsive
![Mobile](https://via.placeholder.com/400x600/667eea/ffffff?text=Mobile+View)
*Fully responsive design for all devices*

## 🛠️ Tech Stack

### **Backend**
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Arcjet (Rate limiting, Bot protection)
- **Email**: Nodemailer with Gmail SMTP
- **Workflows**: Upstash QStash for background jobs

### **Frontend**
- **Languages**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with CSS Grid & Flexbox
- **Charts**: Chart.js for data visualization
- **Icons**: Font Awesome
- **Fonts**: Inter (Google Fonts)

### **DevOps & Tools**
- **Environment**: dotenv for configuration
- **Development**: nodemon for hot reloading
- **API Testing**: REST Client files included

## Project Structure

```
├── app.js                      # Application entry point
├── package.json               # Dependencies and scripts
├── database.js               # Database connection configuration
├── config/
│   └── env.js                # Environment variables configuration
├── controllers/
│   ├── auth.controller.js    # Authentication logic
│   └── user.controller.js    # User management logic
├── middleware/
│   ├── auth.middleware.js    # Authentication middleware
│   └── error.middleware.js   # Error handling middleware
├── models/
│   ├── subscription.model.js # Subscription data model
│   └── users.model.js        # User data model
├── routes/
│   ├── auth.routes.js        # Authentication routes
│   ├── subscription.routes.js # Subscription routes
│   └── users.router.js       # User routes
└── public/                   # Static files
    ├── index.html
    ├── stylesheets/
    └── javascripts/
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Subscription
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create environment files for different environments:
   - `.env.development.local` for development
   - `.env.production.local` for production
   
   Include the following variables:
   ```env
   PORT=3000
   NODE_ENV=development
   DB_url=mongodb://localhost:27017/subscription-tracker
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRES_IN=7d
   ```

4. **Start the application**
   
   For development:
   ```bash
   npm run dev
   ```
   
   For production:
   ```bash
   node app.js
   ```

## API Endpoints

### Authentication Routes (`/api/v1/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/sign-up` | Register a new user | No |
| POST | `/sign-in` | User login | No |
| POST | `/sign-out` | User logout | No |

### User Routes (`/api/v1/users`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | Get all users | No |
| GET | `/:id` | Get user by ID | Yes |
| POST | `/` | Create new user | No |
| PUT | `/:id` | Update user | No |
| DELETE | `/:id` | Delete user | No |

### Subscription Routes (`/api/v1/subscription`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | Get all subscriptions | No |
| GET | `/:id` | Get subscription by ID | Yes |
| POST | `/` | Create new subscription | No |
| PUT | `/:id` | Update subscription | No |
| DELETE | `/:id` | Delete subscription | No |
| GET | `/user/:id` | Get user's subscriptions | No |
| PUT | `/:id/cancel` | Cancel subscription | No |
| GET | `/upcoming-renewals` | Get upcoming renewals | No |

## Authentication

This API uses JWT (JSON Web Tokens) for authentication. To access protected endpoints:

1. Sign up or sign in to receive a JWT token
2. Include the token in your requests using cookies (handled automatically by the browser)
3. The `authorize` middleware will validate the token for protected routes

## Error Handling

The application includes comprehensive error handling:
- Custom error middleware for consistent error responses
- Validation errors for invalid requests
- Authentication errors for unauthorized access
- Database connection errors

## Development

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or remote connection)
- npm or yarn package manager

### Development Commands
```bash
# Install dependencies
npm install

# Run in development mode with hot reloading
npm run dev

# Run tests (when implemented)
npm test
```

### Environment Setup
The application uses environment-specific configuration files:
- Development: `.env.development.local`
- Production: `.env.production.local`

Set `NODE_ENV` to switch between environments.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the package.json file for details.

## TODO / Roadmap

- [ ] Implement proper subscription controller logic
- [ ] Add input validation and sanitization
- [ ] Implement comprehensive testing suite
- [ ] Add API documentation with Swagger/OpenAPI
- [ ] Implement pagination for list endpoints
- [ ] Add subscription reminder notifications
- [ ] Implement subscription categories and filtering
- [ ] Add subscription cost tracking and analytics
- [ ] Implement user dashboard
- [ ] Add email notifications for renewals

## Support

If you encounter any issues or have questions, please open an issue in the repository.#   S u b s c r i p t i o n _ T r a c k e r 
 
 
