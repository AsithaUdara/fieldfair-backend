// File Location: src/loaders/mongoose.js

const mongoose = require('mongoose');
const config = require('../config'); // Import our configuration

// We export an asynchronous function that attempts to connect to the database
module.exports = async () => {
  try {
    // Use the mongoUri from our config file to connect
    await mongoose.connect(config.mongoUri);
    console.log('✅ MongoDB connected successfully!');
  } catch (error) {
    // If the connection fails, log the error and stop the application
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};