const mongoose = require("mongoose");

const groceryItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: String,
  category: String
});

module.exports = mongoose.model("GroceryItem", groceryItemSchema);
