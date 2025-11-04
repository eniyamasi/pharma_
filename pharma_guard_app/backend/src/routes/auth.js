const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const verifyToken = require('../middleware/verifyToken');

// Public
router.post('/signup', authController.signup);
router.post('/login', authController.login);

// Protected - get current user
router.get('/me', verifyToken, authController.me);

module.exports = router;
