/* eslint-disable @typescript-eslint/no-require-imports */
const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const authMiddleware = require('../middleware/authMiddleware');

// Protected route (Requires valid JWT token)
router.post('/', authMiddleware, chatController.handleChat);

module.exports = router;
