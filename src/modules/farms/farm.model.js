// File Location: src/modules/farms/farm.model.js

const mongoose = require('mongoose');

const farmSchema = new mongoose.Schema(
  {
    // This creates the essential link between a Farm and its User (the Farmer)
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // This tells Mongoose to link to the 'User' model
      required: true,
      unique: true, // A user can only own one farm
    },
    farmName: {
      type: String,
      required: [true, 'Farm name is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Farm location is required'],
      trim: true,
    },
    // We will add more fields here later (e.g., farmSize, certifications)
    // when we build the "Profile Settings" feature.
  },
  {
    timestamps: true,
  }
);

const Farm = mongoose.model('Farm', farmSchema);

module.exports = Farm;