// File Location: src/modules/users/user.controller.js
const userService = require('./user.service');

exports.completeGoogleSignup = async (req, res) => {
  try {
    // req.user.id comes from our JWT authentication middleware
    const { user, farm } = await userService.completeGoogleSignup(req.user.id, req.body);
    res.status(200).json({ status: 'success', data: { user, farm } });
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message });
  }
};