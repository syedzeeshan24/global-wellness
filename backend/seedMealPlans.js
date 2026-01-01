const mongoose = require("mongoose");
const dotenv = require("dotenv");
const MealPlan = require("./models/MealPlan");

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const mealPlans = [
  // Italian meal plans (existing)
  {
    name: "Italian Cuisine Week",
    description: "Classic Italian meals for a delicious week",
    meals: [
      { name: "Spaghetti Carbonara", servings: 1, image: "/assets/images/bai.jpg" },
      { name: "Margherita Pizza", servings: 1, image: "/assets/images/pizza.jpg" },
      { name: "Lasagna", servings: 1, image: "/assets/images/lasagna.jpg" },
      { name: "Caprese Salad", servings: 1, image: "/assets/images/caprese.jpg" },
      { name: "Risotto alla Milanese", servings: 1, image: "/assets/images/risotto.jpg" },
      { name: "Tiramisu", servings: 1, image: "/assets/images/tiramisu.jpg" },
    ],
  },
  // Mexico meal plan
  {
    name: "Mexican Fiesta Week",
    description: "Spicy and flavorful meals from Mexico",
    meals: [
      { name: "Tacos al Pastor", servings: 1, image: "/assets/images/tacos_al_pastor.jpg" },
      { name: "Guacamole & Chips", servings: 1, image: "/assets/images/guacamole.jpg" },
      { name: "Enchiladas Verdes", servings: 1, image: "/assets/images/enchiladas_verdes.jpg" },
      { name: "Chiles Rellenos", servings: 1, image: "/assets/images/chiles_rellenos.jpg" },
      { name: "Tres Leches Cake", servings: 1, image: "/assets/images/tres_leches.jpg" },
    ],
  },
  // USA meal plan
  {
    name: "American Classics Week",
    description: "Favorite meals from the USA",
    meals: [
      { name: "Burgers", servings: 1, image: "/assets/images/burgers.jpg" },
      { name: "Mac & Cheese", servings: 1, image: "/assets/images/mac_and_cheese.jpg" },
      { name: "Fried Chicken", servings: 1, image: "/assets/images/fried_chicken.jpg" },
      { name: "Apple Pie", servings: 1, image: "/assets/images/apple_pie.jpg" },
      { name: "Caesar Salad", servings: 1, image: "/assets/images/caesar_salad.jpg" },
    ],
  },
];

const seedDB = async () => {
  try {
    await MealPlan.deleteMany({});
    await MealPlan.insertMany(mealPlans);
    console.log("🍽️ Meal plans with images seeded successfully!");
  } catch (err) {
    console.error("❌ Error seeding meal plans:", err);
  } finally {
    mongoose.disconnect();
  }
};

seedDB();
