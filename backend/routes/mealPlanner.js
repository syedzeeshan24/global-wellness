const express = require("express");
const router = express.Router();
const MealPlan = require("../models/MealPlan");

// GET all meal plans
router.get("/", async (req, res) => {
  try {
    const mealPlans = await MealPlan.find().populate("meals.recipeId");
    res.json(mealPlans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
