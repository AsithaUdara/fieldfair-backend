// File Location: src/modules/auth/auth.routes.js (Final)

const express = require('express');
const passport = require('passport');
const authController = require('./auth.controller');
const { signToken } = require('./auth.service'); // Ensure signToken is exported from the service

const router = express.Router();

// --- Local Authentication Routes ---
router.post('/register/customer', authController.registerCustomer);
router.post('/register/farmer', authController.registerFarmer);
router.post('/login', authController.login);

// --- Google OAuth 2.0 Authentication Routes ---

// Route 1: The user clicks this link. It saves the intended role to the session.
router.get('/google', (req, res, next) => {
  // Get the intended role from the query parameter ('farmer', 'customer', or 'general')
  const role = req.query.role || 'general';
  
  // Store the intended role in the session to remember it after the Google redirect
  req.session.oauth_role = role;
  
  // Authenticate with Google
  passport.authenticate('google', { 
    scope: ['profile', 'email'], 
    session: false // We use JWTs, not sessions, for our API auth
  })(req, res, next);
});

// Route 2: Google redirects the user back to this URL.
router.get(
  '/google/callback',
  // Passport middleware handles the code exchange with Google and runs our verification callback
  passport.authenticate('google', { 
    failureRedirect: 'http://localhost:3000/login?error=true', // Redirect to frontend on failure
    session: false 
  }),
  // This function runs ONLY on successful authentication
  (req, res) => {
    const user = req.user; // Passport attaches the user to req.user
    const token = signToken(user._id);
    const intendedRole = req.session.oauth_role; // Retrieve the role we saved earlier

    // Clear the temporary session variable
    req.session.oauth_role = null;

    // --- SMART REDIRECT LOGIC ---

    // Case 1: The user is brand new (role is 'pending').
    if (user.role === 'pending') {
      // Redirect them to the 'complete-profile' page on the frontend.
      // Pass the token and user info so the page can use them.
      const userString = encodeURIComponent(JSON.stringify(user));
      res.redirect(
        `http://localhost:3000/auth/complete-profile?token=${token}&user=${userString}&intended_role=${intendedRole}`
      );
    } else {
      // Case 2: The user already exists.
      // Redirect them to the callback page, which will then send them to their dashboard.
      const userString = encodeURIComponent(JSON.stringify(user));
      res.redirect(
        `http://localhost:3000/auth/callback?token=${token}&user=${userString}`
      );
    }
  }
);

module.exports = router;