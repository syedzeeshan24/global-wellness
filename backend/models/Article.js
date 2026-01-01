const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, default: "Admin" },
    videoUrl: { type: String },
    isPremium: { type: Boolean, default: false }, // For premium articles
  },
  { timestamps: true }
);

module.exports = mongoose.model("Article", articleSchema);
