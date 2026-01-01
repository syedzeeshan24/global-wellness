const express = require("express");
const router = express.Router();
const GroceryItem = require("../models/GroceryItem");

// GET all grocery items
router.get("/", async (req, res) => {
  try {
    const items = await GroceryItem.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
