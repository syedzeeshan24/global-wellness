const express = require("express");
const router = express.Router();
const Video = require("../models/video");

// Get all videos
router.get("/", async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json(videos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch videos" });
  }
});

// Add video
router.post("/", async (req, res) => {
  try {
    const { title, description, url, category } = req.body;

    if (!title || !url || !category) {
      return res.status(400).json({ error: "Title, URL & Category required" });
    }

    const newVideo = new Video({ title, description, url, category });
    await newVideo.save();
    res.status(201).json(newVideo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add video" });
  }
});

// Delete video (fixed)
router.delete("/:id", async (req, res) => {
  try {
    const deletedVideo = await Video.findByIdAndDelete(req.params.id);
    if (!deletedVideo) {
      return res.status(404).json({ error: "Video not found" });
    }
    res.json({ message: "Video deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete video" });
  }
});

module.exports = router;
