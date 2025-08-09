// File Location: src/modules/auth/auth.controller.js

const authService = require('./auth.service'); // Our logic layer

// Controller function for customer registration
exports.registerCustomer = async (req, res, next) => {
  try {
    // 1. The data from the frontend form is in `req.body`
    const { user, token } = await authService.registerCustomer(req.body);

    // 2. If successful, send a 201 (Created) status and the user/token data
    res.status(201).json({
      status: 'success',
      message: 'Customer registered successfully!',
      data: {
        user,
        token,
      },
    });
  } catch (error) {
    // 3. If there's an error (e.g., user already exists), send it to the client
    res.status(400).json({
        status: 'error',
        message: error.message
    });
  }
};

// Controller function for farmer registration
exports.registerFarmer = async (req, res, next) => {
  try {
    // 1. Call the service with the form data from `req.body`
    const { user, farm, token } = await authService.registerFarmer(req.body);

    // 2. Send a successful response
    res.status(201).json({
      status: 'success',
      message: 'Farmer registered successfully!',
      data: {
        user,
        farm,
        token,
      },
    });
  } catch (error) {
    // 3. Send an error response
     res.status(400).json({
        status: 'error',
        message: error.message
    });
  }
};

// Add this new function to: src/modules/auth/auth.controller.js

// Controller function for user login
exports.login = async (req, res, next) => {
  try {
    const { user, token } = await authService.login(req.body);

    // Send a 200 (OK) status with the user data and token
    res.status(200).json({
      status: 'success',
      data: {
        user,
        token,
      },
    });
  } catch (error) {
    // For login failures, a 401 (Unauthorized) status is most appropriate
    res.status(401).json({
        status: 'error',
        message: error.message
    });
  }
};