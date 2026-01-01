// backend/seedShop.js
const mongoose = require("mongoose");
const Product = require("./models/Product");
require("dotenv").config();

const products = [
  {
    name: "Vitamin C Supplement",
    category: "supplements",
    price: 12.99,
    description: "Boosts immunity and overall health.",
  },
  {
    name: "Omega-3 Fish Oil",
    category: "supplements",
    price: 18.5,
    description: "Supports heart and brain health.",
  },
  {
    name: "Yoga Mat",
    category: "equipment",
    price: 25.0,
    description: "Non-slip mat for all types of yoga.",
  },
  {
    name: "Dumbbell Set",
    category: "equipment",
    price: 45.0,
    description: "Adjustable dumbbell set for strength training.",
  },
  {
    name: "Healthy Recipes Book",
    category: "books",
    price: 15.0,
    description: "A collection of nutritious recipes.",
  },
  {
    name: "Fitness Guide Book",
    category: "books",
    price: 20.0,
    description: "Guidelines and tips for fitness training.",
  },
  {
    name: "Gift Card $50",
    category: "giftcards",
    price: 50.0,
    description: "Redeemable for products in our shop.",
  },
  {
    name: "Gift Card $100",
    category: "giftcards",
    price: 100.0,
    description: "Redeemable for products in our shop.",
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    await Product.deleteMany({});
    console.log("✅ Deleted all existing products");

    await Product.insertMany(products);
    console.log("✅ Seeded products successfully");

    await mongoose.connection.close();
    console.log("✅ Database connection closed");
  } catch (err) {
    console.error("Seeding error:", err);
  }
};

seedDB();
