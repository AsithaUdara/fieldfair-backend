// File Location: src/modules/products/product.controller.js

const productService = require('./product.service');

exports.createProduct = async (req, res) => {
  try {
    // `req.user.id` is attached by our 'protect' middleware. It's the logged-in user's ID.
    // `req.body` contains the form data (name, price, etc.).
    const newProduct = await productService.createProduct(req.user.id, req.body);
    
    res.status(201).json({
      status: 'success',
      message: 'Product created successfully!',
      data: newProduct,
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message,
    });
  }
};

exports.getMyProducts = async (req, res) => {
    try {
        // We only need the logged-in farmer's ID to fetch their products.
        const products = await productService.getProductsByFarmer(req.user.id);

        res.status(200).json({
            status: 'success',
            results: products.length,
            data: products,
        });
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message,
        });
    }
};