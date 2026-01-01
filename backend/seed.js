const mongoose = require("mongoose");
const Article = require("./models/Article");
const { mongoURI } = require("./config");

mongoose.connect(mongoURI).then(() => console.log("MongoDB connected"));

const articles = [
  { title: "Healthy Living", content: "Tips for healthy living...", category: "Health", author: "Admin" },
  { title: "Meditation Basics", content: "Learn meditation...", category: "Wellness", author: "Admin" },
  { title: "Yoga for Flexibility", content: "Simple yoga poses...", category: "Fitness", author: "Admin" }
];

const seedDB = async () => {
  await Article.deleteMany({});
  await Article.insertMany(articles);
  console.log("Sample articles added!");
  mongoose.disconnect();
};

seedDB();
