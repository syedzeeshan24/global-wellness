const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    url: { type: String, required: true } // YouTube URL or hosted video
  },
  { timestamps: true }
);

module.exports = mongoose.model("Video", videoSchema);
