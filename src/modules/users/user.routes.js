// File Location: src/modules/users/user.routes.js
const express = require('express');
const userController = require('./user.controller');
const { protect } = require('../../middleware/auth.middleware');
const router = express.Router();

// This route is protected. User must send their JWT.
router.patch('/complete-profile', protect, userController.completeGoogleSignup);

module.exports = router;