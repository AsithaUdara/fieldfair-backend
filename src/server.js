// File Location: src/server.js

const express = require('express');
const config = require('./config');
const loaders = require('./loaders');

async function startServer() {
  const app = express();

  // This line is crucial - it loads the database and express settings
  await loaders({ expressApp: app });

  // This line starts the server and keeps it running
  app.listen(config.port, () => {
    console.log(`
    ################################################
    🛡️ Server listening on port: ${config.port} 🛡️
    ################################################
    `);
  }).on('error', err => {
    console.error(err);
    process.exit(1);
  });
}

// Make sure this line is at the end of the file!
startServer();