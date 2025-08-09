// File Location: src/loaders/index.js

const expressLoader = require('./express');
const mongooseLoader = require('./mongoose');

module.exports = async ({ expressApp }) => {
  // 1. Connect to MongoDB
  await mongooseLoader();
  console.log('MongoDB Initialized');

  // 2. Load Express configurations
  await expressLoader({ app: expressApp });
  console.log('Express Initialized');
};