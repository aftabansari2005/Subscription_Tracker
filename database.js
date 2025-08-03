import mongoose from "mongoose";

import { DB_url, NODE_ENV } from "./config/env.js";

if (!DB_url) {
    throw new Error("DB_URL is not set. Please check your environment variables.");
}

if (NODE_ENV !== "production") {
    // Any non-production specific logic can go here
}

// Connect to database
const connectToDatabase = async () => {
    try {
        await mongoose.connect(DB_url);
        console.log(`MongoDB Connected... in environment ${NODE_ENV}`);
    } catch (error) {
        console.log(`Database connection error: ${error.message}`);
        process.exit(1);
    }
};

export default connectToDatabase;
