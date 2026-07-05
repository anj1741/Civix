/* eslint-disable @typescript-eslint/no-require-imports */
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const chatRoutes = require('./routes/chatRoutes');

const app = express();

// Enable Cross-Origin Resource Sharing (CORS)
// Allows Next.js frontend to securely access Express APIs
app.use(cors({
  origin: '*', // In production, replace with specific frontend domains for security
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parser middleware for JSON payloads
app.use(express.json());

// Routes mounting
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'CIVIX backend is running normally.' });
});

// Global 404 Route handler
app.use((req, res, next) => {
  res.status(404).json({ error: 'Endpoint not found.' });
});

// Global Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload format.' });
  }

  res.status(500).json({
    error: 'An internal server error occurred. Please try again later.'
  });
});

module.exports = app;
