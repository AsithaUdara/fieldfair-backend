// File Location: src/modules/users/user.service.js
const User = require('./user.model');
const Farm = require('../farms/farm.model');


exports.completeGoogleSignup = async (userId, data) => {
  const { role, farmName, location, phone, address } = data;
  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found.');
  }
  
  // --- THIS IS THE CORRECTED LOGIC ---
  // Only allow this operation if the user's role is still 'pending'.
  if (user.role !== 'pending') {
    throw new Error('This profile has already been completed. You cannot change your role.');
  }

  // Update user details
  user.role = role;
  user.phone = phone;
  user.address = address;
  
  let farm = null;
  if (role === 'farmer') {
    if (!farmName || !location) {
      throw new Error('Farm name and location are required for farmers.');
    }
    // Check if a farm already exists for this user to prevent duplicates
    const existingFarm = await Farm.findOne({ farmerId: userId });
    if (existingFarm) {
        throw new Error('A farm profile already exists for this user.');
    }
    farm = await Farm.create({ farmerId: userId, farmName, location });
  }

  await user.save({ validateBeforeSave: false }); // Skip validation for fields not present (like password)
  
  user.password = undefined;
  return { user, farm };
};