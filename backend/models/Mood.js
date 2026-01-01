const mongoose = require("mongoose");

const MoodSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // changed from ObjectId to String for guest users
  mood: { type: String, required: true },   // e.g., Happy, Sad, Anxious
  note: { type: String },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Mood", MoodSchema);
