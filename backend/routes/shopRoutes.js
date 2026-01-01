const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// GET all products or filter by category
router.get("/", async (req, res) => {
  try {
    const { category } = req.query; // e.g., /api/shop?category=Supplements
    const filter = category ? { category } : {};
    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
