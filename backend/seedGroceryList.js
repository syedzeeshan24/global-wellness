// seedGroceryList.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const GroceryItem = require("./models/GroceryItem");

dotenv.config(); // Load MONGO_URI from .env

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const groceryItems = [
  { name: "Apples", quantity: "As desired" },
  { name: "Grapes", quantity: "As desired" },
  { name: "Papaya", quantity: "As desired" },
  { name: "Milk", quantity: "As desired" },
  { name: "Pineapples", quantity: "As desired" },
  { name: "Avocados", quantity: "As desired" },
  { name: "Bananas", quantity: "As desired" },
  { name: "Berries (mixed)", quantity: "As desired" },
  { name: "Oranges", quantity: "As desired" },
  { name: "Broccoli", quantity: "As desired" },
  { name: "Spinach", quantity: "As desired" },
  { name: "Bell Peppers", quantity: "As desired" },
  { name: "Carrots", quantity: "As desired" },
  { name: "Sweet Potatoes", quantity: "As desired" },
  { name: "Chicken Breast", quantity: "As desired" },
  { name: "Salmon", quantity: "As desired" },
  { name: "Tuna (canned)", quantity: "As desired" },
  { name: "Eggs", quantity: "As desired" },
  { name: "Tofu", quantity: "As desired" },
  { name: "Greek Yogurt", quantity: "As desired" },
  { name: "Brown Rice", quantity: "As desired" },
  { name: "Quinoa", quantity: "As desired" },
  { name: "Whole Grain Bread", quantity: "As desired" },
  { name: "Olive Oil", quantity: "As desired" },
  { name: "Almonds", quantity: "As desired" },
  { name: "Chia Seeds", quantity: "As desired" },
  { name: "Canned Tomatoes", quantity: "As desired" },
  { name: "Low‑sodium Broth", quantity: "As desired" },
  { name: "Salsa (low sodium)", quantity: "As desired" },
  { name: "Frozen Mixed Vegetables", quantity: "As desired" }
];

const seedDB = async () => {
  try {
    await GroceryItem.deleteMany({}); // Clear old items
    await GroceryItem.insertMany(groceryItems);
    console.log("🍎 Grocery list seeded!");
  } catch (err) {
    console.error("Error seeding grocery list:", err);
  } finally {
    mongoose.disconnect();
  }
};

seedDB();
