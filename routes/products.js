const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET all active products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ active: true });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;