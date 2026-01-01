const router = require("express").Router();
const {
  getArticles,
  getArticleById,
  createArticle,
} = require("../controllers/articleController");

const { authMiddleware } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getArticles);          // GET all articles
router.get("/:id", getArticleById);    // GET single article

// Protected route to create an article
router.post("/", authMiddleware, createArticle);

module.exports = router;
