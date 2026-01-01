// routes/shop.js
const express = require("express");
const router = express.Router();
const ShopItem = require("../models/ShopItem");

// GET all shop items
router.get("/", async (req, res) => {
  try {
    const items = await ShopItem.find({});
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch shop items" });
  }
});

module.exports = router;
