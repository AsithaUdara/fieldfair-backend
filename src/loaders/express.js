// File Location: src/loaders/express.js (Updated)

const express = require('express');
const cors = require('cors');
const session = require('express-session');
const authRoutes = require('../modules/auth/auth.routes');
const userRoutes = require('../modules/users/user.routes');
const productRoutes = require('../modules/products/product.routes'); // <-- 1. IMPORT
const passportLoader = require('./passport');

module.exports = ({ app }) => {
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(
    session({
      secret: 'a_temporary_secret_for_oauth_flow', // A temporary secret
      resave: false,
      saveUninitialized: false,
      cookie: { secure: false } // Set to true if using HTTPS in production
    })
  );
  passportLoader(app);
  
  app.get('/health', (req, res) => { /* ... */ });

  // --- MOUNT ROUTES ---
  app.use('/api/auth', authRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/products', productRoutes); // <-- 2. MOUNT

  return app;
};