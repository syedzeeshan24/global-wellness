const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    image: String,

    // Allow multiple videos
    video: {
      type: [String], // array of video URLs
      default: []
    },

    ingredients: {
      type: [String],
      default: []
    },

    instructions: {
      type: [String],
      default: []
    },

    diet: {
      type: [String],
      default: []
    },

    region: String,

    calories: Number,
    protein: Number,
    fat: Number,
    carbs: Number
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recipe", recipeSchema);
