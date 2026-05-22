const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../env') });
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const routes = require('./routes');

const app = express();

const allowedOrigins = [
  'http://localhost:3000',
  process.env.FRONTEND_URL,
  'https://cloud-diary-gbwj.vercel.app',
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
