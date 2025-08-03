import { config } from "dotenv";
config( {path : `.env.${process.env.NODE_ENV || 'development'}.local` } );

export const {
    PORT,
    NODE_ENV,
    DB_url,
    JWT_SECRET,
    JWT_EXPIRES_IN,
    ARCJET_API_KEY,
    ARCJET_ENV,
    SERVER_URL,
    QSTASH_TOKEN,
    QSTASH_URL,
    EMAIL_PASSWORD
} = process.env;
