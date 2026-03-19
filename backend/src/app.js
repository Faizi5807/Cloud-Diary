const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const routes = require('./routes');

const app = express();

const allowedOrigins = [
  'http://localhost:3000',
  process.env.FRONTEND_URL,          // e.g. "https://my-diary-app.vercel.app"
  'https://cloud-diary.vercel.app',  // Example production domain (put yours here)
].filter(Boolean);

app.use(cors({ 
  origin: (origin, callback) => {
    // Allow if no origin (e.g. mobile app/postman) or if origin is in allowed list
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }, 
  credentials: true 
}));
app.use(express.json());
app.use(cookieParser());

app.use('/api', routes);

module.exports = app;
