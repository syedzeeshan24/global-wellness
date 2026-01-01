const Article = require("../models/Article");

// Get all articles
exports.getArticles = async (req, res) => {
  try {
    const articles = await Article.find().sort({ createdAt: -1 });
    res.status(200).json(articles);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch articles" });
  }
};

// Get single article by ID
exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ message: "Article not found" });
    res.status(200).json(article);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch article" });
  }
};

// Create new article
exports.createArticle = async (req, res) => {
  try {
    const { title, content, author, videoUrl, isPremium } = req.body;

    const article = await Article.create({
      title,
      content,
      author: author || "Admin",
      videoUrl: videoUrl || "",
      isPremium: isPremium || false,
    });

    res.status(201).json(article);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};
