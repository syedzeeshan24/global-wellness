const mongoose = require("mongoose");
const Article = require("./models/Article");

mongoose.connect("mongodb://127.0.0.1:27017/global-wellness", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const articles = [
  {
    title: "10 Tips for a Healthier Lifestyle",
    content: "Eat more vegetables, exercise regularly, drink water, sleep well...",
    isPremium: false,
    videoUrl: "https://www.youtube.com/watch?v=-_VhU5rqyko",
  },
  {
    title: "Meditation Techniques for Beginners",
    content: "Start with 5 minutes daily, focus on your breath, eliminate distractions...",
    isPremium: false,
    videoUrl: "https://www.youtube.com/watch?v=QArcemYQsV0",
  },
  {
    title: "Healthy Recipes You Must Try",
    content: "Quinoa salad, avocado toast, smoothie bowls...",
    isPremium: true,
    videoUrl: "https://www.youtube.com/watch?v=uBoQJkNEx-M",
  },
  {
    title: "Yoga Poses to Improve Flexibility",
    content: "Downward dog, cobra, cat-cow, child's pose...",
    isPremium: true,
    videoUrl: "https://www.youtube.com/watch?v=s2NQhpFGIOg",
  },
];

const seed = async () => {
  await Article.deleteMany({});
  await Article.insertMany(articles);
  console.log("Database seeded!");
  mongoose.connection.close();
};

seed();
