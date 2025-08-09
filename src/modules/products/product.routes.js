// File Location: src/modules/products/product.routes.js

const express = require('express');
const productController = require('./product.controller');
const { protect } = require('../../middleware/auth.middleware'); // Our JWT protection middleware

const router = express.Router();

// --- All routes below this line are protected ---
// The `protect` middleware will run before any controller function on this router.
// It verifies the JWT and attaches the user to `req.user`.
router.use(protect);

// Route to create a new product for the logged-in farmer
// POST /api/products
router.post('/', productController.createProduct);

// Route to get all products for the logged-in farmer
// GET /api/products/my-products
router.get('/my-products', productController.getMyProducts);

// We can add routes for updating and deleting products later.

module.exports = router;