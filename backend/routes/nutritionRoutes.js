const express = require("express");
const router = express.Router();

const Recipe = require("../models/Recipe");
const MealPlan = require("../models/MealPlan");
const GroceryItem = require("../models/GroceryItem");

// Get all recipes
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all recipes (alias)
router.get("/recipes", async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all meal plans
router.get("/meal-planner", async (req, res) => {
  try {
    const meals = await MealPlan.find();
    res.json(meals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all grocery items
router.get("/grocery-list", async (req, res) => {
  try {
    const items = await GroceryItem.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Get single recipe by ID (KEEP LAST)
router.get("/:id", async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    res.json(recipe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
