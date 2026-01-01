const express = require("express");
const cors = require("cors");
const connectDB = require("./config");

const authRoutes = require("./routes/authRoutes");
const articleRoutes = require("./routes/articleRoutes");
const aiRoutes = require("./routes/aiRoutes");
const moodRoutes = require("./routes/moodRoutes");
const videoRoutes = require("./routes/videoRoutes");
const nutritionRoutes = require("./routes/nutritionRoutes");
const shopRoutes = require("./routes/shopRoutes"); // ✅ added shop routes

require("dotenv").config();

const app = express();

// ---------------------
// Middleware
// ---------------------
app.use(cors());
app.use(express.json());

// ---------------------
// 🔓 BYPASS AUTH MIDDLEWARE
// ---------------------
app.use((req, res, next) => {
  req.user = {
    id: "guest-user",
    role: "guest",
    email: "guest@local.dev",
  };
  next();
});

// ---------------------
// Database connection
// ---------------------
connectDB();

// ---------------------
// Routes (ALL PUBLIC NOW)
// ---------------------
app.use("/api/auth", authRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/moods", moodRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/nutrition", nutritionRoutes);
app.use("/api/shop", shopRoutes); // ✅ registered shop routes

// ---------------------
// Health check
// ---------------------
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Global Wellness API running with NO AUTH 🚀",
  });
});

// ---------------------
// Global error handler
// ---------------------
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// ---------------------
// Start server
// ---------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running without auth on port ${PORT}`)
);
