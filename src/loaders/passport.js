// File Location: src/loaders/passport.js

const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const config = require('../config'); // Our centralized configuration
const User = require('../modules/users/user.model'); // Our User model

// We export a function that takes the Express app as an argument
module.exports = (app) => {
  // Initialize passport middleware to be used by the Express app
  app.use(passport.initialize());

  // Configure the Google authentication strategy
  passport.use(
    new GoogleStrategy(
      {
        // --- Configuration ---
        // These are the credentials from your Google Cloud Console
        clientID: config.googleClientId,
        clientSecret: config.googleClientSecret,
        // This is the exact URL Google will redirect to after the user signs in.
        // It MUST match the "Authorized redirect URI" you set up in the console.
        callbackURL: '/api/auth/google/callback',
      },
      // --- Verification Callback ---
      // This function is the most important part. It runs AFTER Google has
      // successfully authenticated the user and sent back their profile.
      async (accessToken, refreshToken, profile, done) => {
        try {
          // 1. Check if a user already exists in OUR database with this Google email
          const existingUser = await User.findOne({ email: profile.emails[0].value });

          if (existingUser) {
            // 2. If the user already exists, we're done. `done` is a passport function
            // that passes the user to the next step in the authentication flow.
            return done(null, existingUser);
          }

          // 3. If the user DOES NOT exist, create a new user in our database.
          const newUser = await User.create({
            email: profile.emails[0].value,
            fullName: profile.displayName,
            // We'll default all Google signups to the 'customer' role.
            // They could change this later if a flow is implemented.
            role: 'pending',
            // Note: 'password' and 'phone' will be empty, which is why we
            // made them optional in the user model.
          });

          // 4. Pass the newly created user to the next step.
          done(null, newUser);
        } catch (error) {
          // If any error occurs, we pass it to passport.
          done(error, false);
        }
      }
    )
  );
};