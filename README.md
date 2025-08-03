# Subscription Tracker API

A RESTful API built with Node.js and Express for managing user subscriptions. This application provides endpoints for user authentication, user management, and subscription tracking with features like upcoming renewal notifications.

## Features

- 🔐 **User Authentication** - Sign up, sign in, and sign out functionality
- 👥 **User Management** - CRUD operations for user accounts
- 📊 **Subscription Management** - Track, create, update, and cancel subscriptions
- 🔔 **Renewal Notifications** - Get upcoming subscription renewals
- 🛡️ **JWT Authentication** - Secure API endpoints with JSON Web Tokens
- 🍪 **Cookie Support** - Session management with cookies
- 🗄️ **MongoDB Integration** - Persistent data storage with Mongoose ODM

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Environment Management**: dotenv
- **Development**: nodemon for hot reloading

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

If you encounter any issues or have questions, please open an issue in the repository.