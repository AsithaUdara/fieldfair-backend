// File Location: src/modules/users/user.model.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
    },
    password: {
      type: String,
      
      minlength: [8, 'Password must be at least 8 characters long'],
      select: false, // Never send the password back in API responses
    },
    phone: {
      type: String,
      unique: true,
      sparse: true, // This tells MongoDB to only enforce uniqueness for documents that have a phone number.
      trim: true,
    },
// In user.model.js
    role: {
      type: String,
      enum: ['farmer', 'customer', 'admin', 'pending'], // <-- ADD 'pending'
      required: true,
    },
    // This field is primarily for customers.
    address: {
      type: String,
      trim: true,
    },
  },
  {
    // This option adds `createdAt` and `updatedAt` fields automatically
    timestamps: true,
  }
);

// Mongoose "pre-save hook" to automatically hash the password before a user is saved
userSchema.pre('save', async function (next) {
  // Only run this function if the password field was actually modified
  if (!this.isModified('password')) return next();

  // Hash the password with a cost factor of 12 for security
  this.password = await bcrypt.hash(this.password, 12);

  next();
});

// This is a custom method we can call on a user document to verify their password during login
userSchema.methods.comparePassword = async function (candidatePassword) {
  // `this.password` is the hashed password from the database
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;