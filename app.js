import express from 'express';
import { PORT } from './config/env.js';
import userRouter from './routes/users.router.js';
import authRouter from './routes/auth.routes.js';
import subscriptionrouter from './routes/subscription.routes.js';
import workflowRouter from './routes/workflow.routes.js';
import connectToDatabase from './database.js';

import errorMiddleware from './middleware/error.middleware.js';
import cookieParser from 'cookie-parser';
import methodOverride from 'method-override'; // Import method-override
import arcjetMiddleware from './middleware/arcjet.middleware.js'; // Import Arcjet middleware

const app = express();

// Middleware to parse JSON request bodies

app.use(express.json());
app.use(methodOverride()); // Use method-override middleware

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(arcjetMiddleware);

// Serve static files
app.use(express.static('public'));


app.use('/api/v1/users', userRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/subscription', subscriptionrouter);
app.use('/api/v1/workflows', workflowRouter);

app.use(errorMiddleware);// Use error middleware to handle any uncaught errors.

app.get('/', (req, res) => {
    res.send('Welcome to the Subscription Tracker');
});

app.listen(PORT, async() => {
    console.log(`Subscription Tracker listening on port ${PORT}`);
    await connectToDatabase(); // Connect to MongoDB database when server starts.

});

export default app;
