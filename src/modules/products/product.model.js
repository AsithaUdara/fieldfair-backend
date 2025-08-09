// File Location: src/modules/products/product.model.js

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    farmId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Farm', // Links this product to a Farm
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
    },
    unit: {
      type: String,
      required: [true, 'Unit (e.g., kg, bunch, item) is required'],
      trim: true,
    },
    stockQuantity: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      default: 0,
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: ['Vegetables', 'Fruits', 'Grains', 'Herbs', 'Dairy', 'Honey', 'Other'],
    },
    productImage: {
      type: String,
      default: 'default-product.jpg', // A placeholder image
    },
  },
  {
    timestamps: true,
  }
);

// This ensures that a farm cannot have two products with the exact same name
productSchema.index({ farmId: 1, name: 1 }, { unique: true });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;