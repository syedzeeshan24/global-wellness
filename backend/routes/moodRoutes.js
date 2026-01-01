const express = require("express");
const router = express.Router();
const Mood = require("../models/Mood");

// ========================
// Create a mood entry
// ========================
router.post("/", async (req, res) => {
  try {
    const { mood, note, userId } = req.body;
    if (!userId || !mood) {
      return res.status(400).json({ message: "userId and mood are required" });
    }

    const newMood = new Mood({ userId, mood, note });
    await newMood.save();
    res.status(201).json(newMood);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to save mood" });
  }
});

// ========================
// Get all moods for a user
// ========================
router.get("/", async (req, res) => {
  try {
    const { userId } = req.query; // get userId from query param
    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const moods = await Mood.find({ userId }).sort({ date: 1 });
    res.json(moods);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch moods" });
  }
});

module.exports = router;
