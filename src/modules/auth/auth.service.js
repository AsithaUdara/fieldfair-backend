// File Location: src/modules/auth/auth.service.js (Corrected)

const User = require('../users/user.model');
const Farm = require('../farms/farm.model');
const jwt = require('jsonwebtoken');
const config = require('../../config');

/**
 * Creates a JWT for a given user ID.
 * @param {string} userId - The ID of the user.
 * @returns {string} - The generated JSON Web Token.
 */
const signToken = (userId) => {
  return jwt.sign({ id: userId }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
};

// --- We are now exporting signToken so other files can use it ---
exports.signToken = signToken;

/**
 * Registers a new customer.
 */
exports.registerCustomer = async (customerData) => {
  // ... (rest of the function is correct, no changes needed)
  const { fullName, email, phone, password, address } = customerData;
  const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
  if (existingUser) {
    throw new Error('A user with this email or phone number already exists.');
  }
  const newUser = await User.create({ fullName, email, phone, password, address, role: 'customer' });
  const token = signToken(newUser._id);
  newUser.password = undefined;
  return { user: newUser, token };
};

/**
 * Registers a new farmer.
 */
exports.registerFarmer = async (farmerData) => {
  // ... (rest of the function is correct, no changes needed)
  const { fullName, email, phone, password, farmName, location } = farmerData;
  const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
  if (existingUser) {
    throw new Error('A user with this email or phone number already exists.');
  }
  const newFarmerUser = await User.create({ fullName, email, phone, password, role: 'farmer' });
  const newFarm = await Farm.create({ farmerId: newFarmerUser._id, farmName, location });
  const token = signToken(newFarmerUser._id);
  newFarmerUser.password = undefined;
  return { user: newFarmerUser, farm: newFarm, token };
};

/**
 * Logs in a user.
 */
exports.login = async (loginData) => {
    // ... (rest of the function is correct, no changes needed)
    const { email, password } = loginData;
    if (!email || !password) {
        throw new Error('Please provide email and password.');
    }
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
        throw new Error('Invalid email or password.');
    }
    const token = signToken(user._id);
    user.password = undefined;
    return { user, token };
};