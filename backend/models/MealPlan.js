const mongoose = require("mongoose");

const mealPlanSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  meals: [
    {
      recipeId: { type: mongoose.Schema.Types.ObjectId, ref: "Recipe" },
      name: String,
      servings: Number,
      image: String, // <-- Add this field for meal images
    }
  ]
});

module.exports = mongoose.model("MealPlan", mealPlanSchema);
