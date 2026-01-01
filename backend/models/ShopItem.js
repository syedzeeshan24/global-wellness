// models/ShopItem.js
const mongoose = require("mongoose");

const ShopItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ["Supplements","Equipment","Books & Guides","Gift Cards"], required: true },
  price: { type: Number, required: true },
  image: { type: String }, // URL or local path
});

module.exports = mongoose.model("ShopItem", ShopItemSchema);
