const mongoose = require("mongoose");
const Recipe = require("./models/Recipe");
require("dotenv").config();
const connectDB = require("./config"); // Your DB connection function

connectDB();

// ✅ Template for all countries
const recipesByCountry = {
  Italy: [
  {
    name: "Spaghetti Bolognese",
    diet: ["Non-Vegetarian"],
    region: "Italy",
    calories: 520,
    protein: 25,
    fat: 15,
    carbs: 60,
    image: "/assets/images/spaghetti-bolognese.jpg",
    video: "https://www.youtube.com/embed/A4OeQAYfoIw",
    description: "Classic Italian pasta dish with a rich and savory meat sauce.",
    ingredients: [
      "200g spaghetti",
      "250g ground beef",
      "1 cup tomato sauce",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "2 tbsp olive oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Boil spaghetti according to package instructions.",
      "Heat olive oil in a pan and sauté onion and garlic until soft.",
      "Add ground beef and cook until browned.",
      "Add tomato sauce, salt, and pepper, simmer for 10 minutes.",
      "Combine spaghetti with sauce and serve hot."
    ]
  },
  {
    name: "Margherita Pizza",
    diet: ["Vegetarian"],
    region: "Italy",
    calories: 300,
    protein: 12,
    fat: 10,
    carbs: 40,
    image: "/assets/images/margherita-pizza.jpg",
    description: "Simple and classic pizza with fresh mozzarella and basil.",
    ingredients: [
      "Pizza dough",
      "1/2 cup tomato sauce",
      "100g mozzarella cheese",
      "Fresh basil leaves",
      "2 tbsp olive oil"
    ],
    instructions: [
      "Preheat oven to 220°C (430°F).",
      "Spread tomato sauce over the dough.",
      "Add mozzarella and basil leaves.",
      "Drizzle with olive oil and bake for 12–15 minutes until crust is golden.",
      "Serve hot."
    ]
  },
  {
    name: "Risotto alla Milanese",
    diet: ["Vegetarian"],
    region: "Italy",
    calories: 450,
    protein: 10,
    fat: 15,
    carbs: 65,
    image: "/assets/images/risotto-alla-milanese.jpg",
    description: "Creamy saffron-infused risotto from Milan.",
    ingredients: [
      "1 cup Arborio rice",
      "1 small onion, chopped",
      "3 cups vegetable broth",
      "1/2 tsp saffron threads",
      "2 tbsp butter",
      "50g Parmesan cheese, grated"
    ],
    instructions: [
      "Heat broth and keep warm.",
      "Sauté onion in butter until translucent.",
      "Add rice and cook 2 minutes.",
      "Add broth gradually, stirring constantly, until rice is tender.",
      "Stir in saffron and Parmesan before serving."
    ]
  },
  {
    name: "Lasagna",
    diet: ["Non-Vegetarian"],
    region: "Italy",
    calories: 600,
    protein: 30,
    fat: 25,
    carbs: 60,
    image: "/assets/images/lasagna.jpg",
    description: "Layered pasta dish with meat, tomato sauce, and cheese.",
    ingredients: [
      "9 lasagna noodles",
      "300g ground beef",
      "2 cups tomato sauce",
      "1 cup ricotta cheese",
      "1 cup mozzarella cheese",
      "1/2 cup Parmesan cheese",
      "1 onion, chopped"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Cook noodles according to package.",
      "Brown beef with onion, add tomato sauce.",
      "Layer noodles, sauce, ricotta, and mozzarella in a baking dish.",
      "Top with Parmesan and bake 25–30 minutes."
    ]
  },
  {
    name: "Tiramisu",
    diet: ["Vegetarian"],
    region: "Italy",
    calories: 450,
    protein: 8,
    fat: 20,
    carbs: 55,
    image: "/assets/images/tiramisu.jpg",
    description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream.",
    ingredients: [
      "200g ladyfingers",
      "250g mascarpone cheese",
      "2 eggs",
      "1/2 cup sugar",
      "1 cup coffee, cooled",
      "Cocoa powder for dusting"
    ],
    instructions: [
      "Whisk eggs and sugar until pale and creamy.",
      "Fold in mascarpone cheese gently.",
      "Dip ladyfingers in coffee and layer in dish.",
      "Spread mascarpone mixture over the ladyfingers.",
      "Repeat layers and dust with cocoa powder. Chill before serving."
    ]
  },
  {
    name: "Caprese Salad",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Italy",
    calories: 250,
    protein: 8,
    fat: 18,
    carbs: 10,
    image: "/assets/images/caprese-salad.jpg",
    description: "Fresh tomatoes, mozzarella, and basil drizzled with olive oil.",
    ingredients: [
      "2 large tomatoes, sliced",
      "100g fresh mozzarella, sliced",
      "Fresh basil leaves",
      "2 tbsp olive oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Layer tomato and mozzarella slices on a plate.",
      "Tuck basil leaves in between.",
      "Drizzle with olive oil and season with salt and pepper.",
      "Serve immediately."
    ]
  }
],

  USA: [
  {
    name: "Chicken Salad",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "USA",
    calories: 350,
    protein: 30,
    fat: 15,
    carbs: 10,
    image: "/assets/images/chicken-salad.jpg",
    description: "Healthy chicken salad with fresh greens.",
    ingredients: [
      "150g grilled chicken breast",
      "1 cup mixed greens",
      "1/2 cucumber, sliced",
      "1 tomato, chopped",
      "2 tbsp olive oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Grill the chicken until fully cooked.",
      "Mix vegetables in a bowl.",
      "Slice the chicken and place on top of greens.",
      "Drizzle olive oil and season with salt and pepper.",
      "Serve immediately."
    ]
  },
  {
    name: "Cheeseburger",
    diet: ["Non-Vegetarian"],
    region: "USA",
    calories: 550,
    protein: 28,
    fat: 30,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    description: "Classic American cheeseburger with lettuce, tomato, and cheese.",
    ingredients: [
      "200g ground beef patty",
      "1 burger bun",
      "1 slice cheddar cheese",
      "Lettuce, tomato, pickles",
      "1 tbsp ketchup and mustard"
    ],
    instructions: [
      "Cook the beef patty on a skillet until desired doneness.",
      "Toast the burger bun lightly.",
      "Assemble patty, cheese, lettuce, tomato, pickles, and sauces on bun.",
      "Serve with fries or salad."
    ]
  },
  {
    name: "Pancakes with Maple Syrup",
    diet: ["Vegetarian"],
    region: "USA",
    calories: 400,
    protein: 8,
    fat: 12,
    carbs: 65,
    image: "/assets/images/pancakes-maple-scrup.jpg",
    description: "Fluffy American-style pancakes served with maple syrup.",
    ingredients: [
      "1 cup all-purpose flour",
      "1 cup milk",
      "1 egg",
      "1 tbsp sugar",
      "1 tsp baking powder",
      "Butter for cooking"
    ],
    instructions: [
      "Mix flour, sugar, and baking powder.",
      "Whisk in milk and egg until smooth.",
      "Heat a pan and pour batter to form pancakes.",
      "Cook until bubbles form, flip and cook the other side.",
      "Serve with butter and maple syrup."
    ]
  },
  {
    name: "Mac and Cheese",
    diet: ["Vegetarian"],
    region: "USA",
    calories: 500,
    protein: 15,
    fat: 25,
    carbs: 50,
    image: "/assets/images/mac-cheeze.jpg",
    description: "Creamy baked macaroni and cheese, a classic comfort food.",
    ingredients: [
      "200g elbow macaroni",
      "2 cups cheddar cheese, shredded",
      "1 cup milk",
      "2 tbsp butter",
      "2 tbsp flour",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Cook macaroni according to package instructions.",
      "Melt butter in a saucepan, whisk in flour to make a roux.",
      "Gradually add milk, whisk until smooth.",
      "Add cheese, stir until melted and creamy.",
      "Combine macaroni with cheese sauce and bake at 180°C (350°F) for 15 minutes."
    ]
  },
  {
    name: "BBQ Ribs",
    diet: ["Non-Vegetarian"],
    region: "USA",
    calories: 650,
    protein: 40,
    fat: 35,
    carbs: 20,
    image: "/assets/images/bbq-ribs.jpg",
    description: "Tender pork ribs slathered with smoky BBQ sauce.",
    ingredients: [
      "500g pork ribs",
      "1/2 cup BBQ sauce",
      "1 tbsp olive oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Preheat oven to 160°C (320°F).",
      "Rub ribs with salt and pepper, drizzle with olive oil.",
      "Bake covered for 2 hours until tender.",
      "Brush BBQ sauce and bake uncovered for another 15 minutes.",
      "Serve hot."
    ]
  },
  {
    name: "Apple Pie",
    diet: ["Vegetarian"],
    region: "USA",
    calories: 450,
    protein: 4,
    fat: 20,
    carbs: 60,
    image: "/assets/images/apple-pie.jpg",
    description: "Classic American apple pie with sweet cinnamon filling.",
    ingredients: [
      "1 pie crust",
      "4 apples, peeled and sliced",
      "1/2 cup sugar",
      "1 tsp cinnamon",
      "2 tbsp butter"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Mix apples, sugar, and cinnamon.",
      "Place mixture in pie crust, dot with butter.",
      "Cover with top crust and seal edges.",
      "Bake 45 minutes until golden brown."
    ]
  }
],

  India: [
  {
    name: "Chicken Curry",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "India",
    calories: 500,
    protein: 35,
    fat: 20,
    carbs: 40,
    image: "/assets/images/curry.jpg",
    description: "Spicy Indian chicken curry with rich flavor.",
    ingredients: [
      "250g chicken breast",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "1 cup coconut milk",
      "2 tbsp curry powder",
      "1 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil in a pan and sauté onion and garlic until soft.",
      "Add chicken and brown on all sides.",
      "Add curry powder and coconut milk, simmer for 20 minutes.",
      "Season with salt and serve hot with rice or naan."
    ]
  },
  {
    name: "Paneer Butter Masala",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "India",
    calories: 450,
    protein: 20,
    fat: 25,
    carbs: 35,
    image: "/assets/images/paneer.jpg",
    description: "Creamy tomato-based curry with Indian cottage cheese.",
    ingredients: [
      "200g paneer, cubed",
      "1 onion, chopped",
      "2 tomatoes, pureed",
      "2 tbsp butter",
      "1/2 cup cream",
      "Spices: cumin, garam masala, chili powder",
      "Salt to taste"
    ],
    instructions: [
      "Heat butter in a pan, sauté onion until translucent.",
      "Add tomato puree and spices, cook 5 minutes.",
      "Add paneer cubes and cream, simmer 10 minutes.",
      "Serve hot with naan or rice."
    ]
  },
  {
    name: "Aloo Gobi",
    diet: ["Vegan", "Gluten-Free"],
    region: "India",
    calories: 300,
    protein: 6,
    fat: 12,
    carbs: 40,
    image: "/assets/images/gobi.jpg",
    description: "Classic spiced potato and cauliflower curry.",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, cut into florets",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "Spices: turmeric, cumin, coriander, chili powder",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil in a pan, sauté onions until golden.",
      "Add spices, potatoes, and cauliflower. Cook 5 minutes.",
      "Add tomatoes, cover, and simmer 15–20 minutes.",
      "Serve hot with roti or rice."
    ]
  },
  {
    name: "Masala Dosa",
    diet: ["Vegetarian", "Gluten-Free if using rice flour"],
    region: "India",
    calories: 350,
    protein: 8,
    fat: 10,
    carbs: 60,
    image: "/assets/images/dosa.jpg",
    description: "Crispy rice pancake stuffed with spiced potato filling.",
    ingredients: [
      "1 cup rice flour",
      "1/4 cup urad dal (split black lentils)",
      "2 potatoes, boiled and mashed",
      "1 onion, chopped",
      "Spices: mustard seeds, turmeric, chili powder",
      "Salt and oil for cooking"
    ],
    instructions: [
      "Soak rice and urad dal, grind into batter, ferment overnight.",
      "Prepare potato filling with onions and spices.",
      "Spread batter on a hot griddle, cook until crisp.",
      "Add potato filling, fold dosa, and serve with chutney."
    ]
  },
  {
    name: "Chole (Chickpea Curry)",
    diet: ["Vegan", "Gluten-Free"],
    region: "India",
    calories: 400,
    protein: 15,
    fat: 10,
    carbs: 60,
    image: "/assets/images/chole.jpg",
    description: "Spicy North Indian chickpea curry.",
    ingredients: [
      "1 cup chickpeas, soaked overnight",
      "1 onion, chopped",
      "2 tomatoes, pureed",
      "2 tbsp oil",
      "Spices: cumin, coriander, turmeric, garam masala, chili powder",
      "Salt to taste"
    ],
    instructions: [
      "Boil chickpeas until tender.",
      "Heat oil in a pan, sauté onions and spices.",
      "Add tomato puree and cook 5 minutes.",
      "Add chickpeas and simmer 15–20 minutes.",
      "Serve hot with rice or bhature."
    ]
  },
  {
    name: "Gulab Jamun",
    diet: ["Vegetarian"],
    region: "India",
    calories: 300,
    protein: 5,
    fat: 12,
    carbs: 45,
    image: "/assets/images/jamun.jpg",
    description: "Soft fried milk dumplings soaked in sugar syrup, classic Indian dessert.",
    ingredients: [
      "1 cup milk powder",
      "1/4 cup all-purpose flour",
      "2 tbsp ghee",
      "Milk to form dough",
      "1 cup sugar",
      "1/2 cup water",
      "Cardamom powder"
    ],
    instructions: [
      "Mix milk powder, flour, and ghee, knead with milk into soft dough.",
      "Roll into small balls and fry until golden.",
      "Prepare sugar syrup with water, sugar, and cardamom.",
      "Soak fried balls in syrup for 1 hour.",
      "Serve warm or at room temperature."
    ]
  }
],

China: [
  {
    name: "Kung Pao Chicken",
    diet: ["Non-Vegetarian"],
    region: "China",
    calories: 450,
    protein: 30,
    fat: 18,
    carbs: 35,
    image: "/assets/images/kung.jpg",
    description: "Spicy stir-fried chicken with peanuts and vegetables.",
    ingredients: [
      "250g chicken breast, diced",
      "1 bell pepper, diced",
      "1/2 cup roasted peanuts",
      "2 tbsp soy sauce",
      "1 tbsp chili sauce",
      "2 cloves garlic, minced",
      "1 tbsp oil"
    ],
    instructions: [
      "Heat oil in a wok, sauté garlic until fragrant.",
      "Add chicken and stir-fry until cooked through.",
      "Add bell peppers, peanuts, soy sauce, and chili sauce.",
      "Stir-fry for another 5 minutes and serve hot with rice."
    ]
  },
  {
    name: "Sweet and Sour Pork",
    diet: ["Non-Vegetarian"],
    region: "China",
    calories: 500,
    protein: 28,
    fat: 20,
    carbs: 45,
    image: "/assets/images/sour.jpg",
    description: "Tender pork in a tangy and sweet sauce with pineapple.",
    ingredients: [
      "200g pork, cubed",
      "1/2 cup pineapple chunks",
      "1 bell pepper, sliced",
      "2 tbsp ketchup",
      "1 tbsp soy sauce",
      "1 tbsp vinegar",
      "Oil for frying"
    ],
    instructions: [
      "Fry pork until golden brown and set aside.",
      "Stir-fry bell peppers and pineapple in a pan.",
      "Add pork and mix with ketchup, soy sauce, and vinegar.",
      "Cook for 5 minutes and serve with steamed rice."
    ]
  },
  {
    name: "Mapo Tofu",
    diet: ["Vegan", "Gluten-Free if using tamari"],
    region: "China",
    calories: 350,
    protein: 15,
    fat: 18,
    carbs: 30,
    image: "/assets/images/tofu.jpg",
    description: "Spicy Sichuan tofu with fermented bean paste.",
    ingredients: [
      "200g firm tofu, cubed",
      "2 tbsp chili bean paste",
      "2 cloves garlic, minced",
      "1 tsp ginger, minced",
      "1/2 cup vegetable broth",
      "1 tbsp oil",
      "1 green onion, chopped"
    ],
    instructions: [
      "Heat oil, sauté garlic and ginger until fragrant.",
      "Add chili bean paste and cook 1 minute.",
      "Add tofu and vegetable broth, simmer for 5 minutes.",
      "Garnish with green onion and serve with rice."
    ]
  },
  {
    name: "Chow Mein",
    diet: ["Vegetarian or add chicken"],
    region: "China",
    calories: 400,
    protein: 12,
    fat: 14,
    carbs: 55,
    image: "/assets/images/chowmin.jpg",
    description: "Stir-fried noodles with vegetables and optional protein.",
    ingredients: [
      "200g noodles",
      "1 cup cabbage, sliced",
      "1 carrot, julienned",
      "1 bell pepper, sliced",
      "2 tbsp soy sauce",
      "1 tbsp sesame oil",
      "Optional: 100g chicken or tofu"
    ],
    instructions: [
      "Boil noodles until al dente and drain.",
      "Heat sesame oil in a pan, stir-fry vegetables (and chicken/tofu if using).",
      "Add noodles and soy sauce, toss to combine.",
      "Serve hot."
    ]
  },
  {
    name: "Hot and Sour Soup",
    diet: ["Vegan", "Gluten-Free if using tamari"],
    region: "China",
    calories: 200,
    protein: 6,
    fat: 8,
    carbs: 25,
    image: "/assets/images/soup.jpg",
    description: "Spicy and tangy soup with tofu and mushrooms.",
    ingredients: [
      "4 cups vegetable broth",
      "100g tofu, cubed",
      "1/2 cup mushrooms, sliced",
      "2 tbsp soy sauce",
      "1 tbsp rice vinegar",
      "1 tsp chili paste",
      "1 tsp cornstarch"
    ],
    instructions: [
      "Bring vegetable broth to a boil.",
      "Add tofu and mushrooms, simmer 5 minutes.",
      "Mix soy sauce, vinegar, chili paste, and cornstarch, then add to soup.",
      "Cook until thickened and serve hot."
    ]
  },
  {
    name: "Spring Rolls",
    diet: ["Vegan"],
    region: "China",
    calories: 250,
    protein: 4,
    fat: 12,
    carbs: 30,
    image: "/assets/images/rolls.jpg",
    description: "Crispy rolls stuffed with vegetables, served with dipping sauce.",
    ingredients: [
      "Spring roll wrappers",
      "1 cup cabbage, shredded",
      "1 carrot, shredded",
      "1/2 bell pepper, sliced",
      "1 tbsp soy sauce",
      "Oil for frying"
    ],
    instructions: [
      "Mix vegetables with soy sauce.",
      "Wrap vegetables in spring roll wrappers.",
      "Fry in hot oil until golden brown.",
      "Serve with sweet chili sauce."
    ]
  }
],

Mexico: [
  {
    name: "Beef Tacos",
    diet: ["Non-Vegetarian"],
    region: "Mexico",
    calories: 450,
    protein: 28,
    fat: 20,
    carbs: 40,
    image: "/assets/images/tacos.jpg",
    description: "Soft or crispy tacos filled with seasoned ground beef and toppings.",
    ingredients: [
      "200g ground beef",
      "4 taco shells",
      "1/2 cup shredded lettuce",
      "1 tomato, chopped",
      "1/4 cup shredded cheese",
      "1 tsp chili powder",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Cook beef with chili powder, salt, and pepper until browned.",
      "Warm taco shells in oven or on pan.",
      "Assemble tacos with beef, lettuce, tomato, and cheese.",
      "Serve immediately."
    ]
  },
  {
    name: "Chicken Enchiladas",
    diet: ["Non-Vegetarian"],
    region: "Mexico",
    calories: 500,
    protein: 35,
    fat: 18,
    carbs: 45,
    image: "/assets/images/chicken-enchiladas.jpg",
    description: "Corn tortillas filled with chicken and baked with red sauce and cheese.",
    ingredients: [
      "6 corn tortillas",
      "200g cooked chicken, shredded",
      "1 cup red enchilada sauce",
      "1/2 cup shredded cheese",
      "1/4 cup chopped onions"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Fill tortillas with chicken and roll them.",
      "Place in baking dish, cover with sauce and cheese.",
      "Bake 15–20 minutes until cheese melts.",
      "Serve hot."
    ]
  },
  {
    name: "Guacamole",
    diet: ["Vegan", "Gluten-Free"],
    region: "Mexico",
    calories: 200,
    protein: 3,
    fat: 18,
    carbs: 10,
    image: "/assets/images/guacamole.jpg",
    video: "https://www.youtube.com/embed/K06J2pFY6yU",
    description: "Creamy avocado dip with lime, onions, and cilantro.",
    ingredients: [
      "2 ripe avocados",
      "1 small onion, chopped",
      "1 tomato, chopped",
      "1 tbsp lime juice",
      "Salt and pepper to taste",
      "Cilantro leaves"
    ],
    instructions: [
      "Mash the avocados in a bowl.",
      "Mix in onion, tomato, lime juice, and cilantro.",
      "Season with salt and pepper.",
      "Serve with tortilla chips or tacos."
    ]
  },
  {
    name: "Chiles Rellenos",
    diet: ["Vegetarian or Non-Vegetarian"],
    region: "Mexico",
    calories: 400,
    protein: 15,
    fat: 18,
    carbs: 40,
    image: "/assets/images/chiles-rellenos.jpg",
    description: "Roasted peppers stuffed with cheese or meat, coated and fried.",
    ingredients: [
      "4 large poblano peppers",
      "100g cheese or cooked meat",
      "2 eggs, beaten",
      "1/2 cup flour",
      "Oil for frying"
    ],
    instructions: [
      "Roast and peel peppers, remove seeds.",
      "Stuff with cheese or meat.",
      "Coat peppers in flour and egg mixture.",
      "Fry until golden brown and serve hot."
    ]
  },
  {
    name: "Mexican Rice",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Mexico",
    calories: 250,
    protein: 5,
    fat: 5,
    carbs: 45,
    image: "/assets/images/mexican-rice.jpg",
    description: "Fluffy rice cooked with tomato, onion, and garlic.",
    ingredients: [
      "1 cup long-grain rice",
      "1 small onion, chopped",
      "1 tomato, diced",
      "2 cups vegetable broth",
      "1 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil in a pan, sauté onion and tomato.",
      "Add rice and stir for 2 minutes.",
      "Add broth, cover, and simmer until rice is cooked.",
      "Fluff with a fork and serve."
    ]
  },
  {
    name: "Tres Leches Cake",
    diet: ["Vegetarian"],
    region: "Mexico",
    calories: 450,
    protein: 8,
    fat: 18,
    carbs: 60,
    image: "/assets/images/tres-leches-cake.jpg",
    description: "Soft sponge cake soaked in three types of milk and topped with whipped cream.",
    ingredients: [
      "1 cup flour",
      "1 cup sugar",
      "4 eggs",
      "1/2 cup milk",
      "1/2 cup condensed milk",
      "1/2 cup evaporated milk",
      "Whipped cream for topping"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Beat eggs and sugar, fold in flour.",
      "Bake 25–30 minutes and let cool.",
      "Pour the three types of milk over the cake.",
      "Top with whipped cream and chill before serving."
    ]
  }
],



France: [
  {
    name: "Omelette",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "France",
    calories: 250,
    protein: 12,
    fat: 18,
    carbs: 2,
    image: "/assets/images/omellete.jpg",
    description: "Classic French omelette with soft, fluffy eggs.",
    ingredients: [
      "2 eggs",
      "1 tbsp milk",
      "Salt and pepper to taste",
      "1/4 cup chopped vegetables (optional)",
      "1 tsp butter"
    ],
    instructions: [
      "Beat eggs with milk, salt, and pepper.",
      "Heat butter in a pan over medium heat.",
      "Pour in the eggs and cook until almost set.",
      "Add vegetables if desired, fold the omelette, and serve."
    ]
  },
  {
    name: "Quiche Lorraine",
    diet: ["Non-Vegetarian"],
    region: "France",
    calories: 400,
    protein: 15,
    fat: 28,
    carbs: 25,
    image: "/assets/images/quiche.jpg",
    description: "Savory tart filled with eggs, cream, cheese, and bacon.",
    ingredients: [
      "1 pie crust",
      "3 eggs",
      "1 cup heavy cream",
      "150g bacon, chopped",
      "1/2 cup grated cheese",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Cook bacon until crisp.",
      "Whisk eggs and cream, add cheese and bacon, season with salt and pepper.",
      "Pour mixture into pie crust and bake 30–35 minutes until set.",
      "Serve warm or cold."
    ]
  },
  {
    name: "Coq au Vin",
    diet: ["Non-Vegetarian"],
    region: "France",
    calories: 550,
    protein: 35,
    fat: 25,
    carbs: 30,
    image: "/assets/images/coq.jpg",
    description: "Classic French chicken stew braised with wine, mushrooms, and onions.",
    ingredients: [
      "500g chicken thighs",
      "1 cup red wine",
      "1 cup chicken broth",
      "100g mushrooms",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "2 tbsp olive oil"
    ],
    instructions: [
      "Heat oil in a pot and brown chicken on all sides.",
      "Sauté onions, garlic, and mushrooms.",
      "Add wine and chicken broth, simmer 40 minutes.",
      "Serve hot with mashed potatoes or bread."
    ]
  },
  {
    name: "Ratatouille",
    diet: ["Vegan", "Gluten-Free"],
    region: "France",
    calories: 200,
    protein: 5,
    fat: 10,
    carbs: 25,
    image: "/assets/images/rata.jpg",
    description: "Stewed vegetables with herbs, a specialty from Provence.",
    ingredients: [
      "1 eggplant, diced",
      "1 zucchini, diced",
      "1 red bell pepper, diced",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "2 tbsp olive oil",
      "1 can diced tomatoes",
      "Salt, pepper, and thyme"
    ],
    instructions: [
      "Heat olive oil in a pot and sauté onion and garlic.",
      "Add remaining vegetables and cook 5–7 minutes.",
      "Add tomatoes, season, and simmer 20 minutes.",
      "Serve warm as a main or side dish."
    ]
  },
  {
    name: "Crêpes",
    diet: ["Vegetarian"],
    region: "France",
    calories: 220,
    protein: 6,
    fat: 8,
    carbs: 30,
    image: "/assets/images/crepes.jpg",
    description: "Thin French pancakes that can be served sweet or savory.",
    ingredients: [
      "1 cup flour",
      "2 eggs",
      "1 cup milk",
      "1 tbsp sugar (for sweet crêpes)",
      "1 tsp butter"
    ],
    instructions: [
      "Mix flour, eggs, milk, and sugar until smooth.",
      "Heat a non-stick pan and lightly grease with butter.",
      "Pour a small amount of batter and spread thin.",
      "Cook 1–2 minutes per side, serve with desired toppings."
    ]
  },
  {
    name: "Tarte Tatin",
    diet: ["Vegetarian"],
    region: "France",
    calories: 350,
    protein: 4,
    fat: 18,
    carbs: 45,
    image: "/assets/images/tart.jpg",
    description: "Upside-down caramelized apple tart, a French classic dessert.",
    ingredients: [
      "1 sheet puff pastry",
      "4 apples, peeled and sliced",
      "1/2 cup sugar",
      "50g butter"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Melt butter and sugar in a pan until caramelized.",
      "Place apples over caramel and cover with puff pastry.",
      "Bake 25–30 minutes until pastry is golden.",
      "Invert onto plate and serve warm."
    ]
  }
],

UAE: [
  {
    name: "Al Harees",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "UAE",
    calories: 550,
    protein: 35,
    fat: 20,
    carbs: 50,
    image: "/assets/images/harees.jpg",
    description: "Slow-cooked wheat and meat dish, traditional Emirati comfort food.",
    ingredients: [
      "500g wheat grains",
      "500g chicken or lamb, chopped",
      "1 tsp salt",
      "1 tsp ghee or butter",
      "Water"
    ],
    instructions: [
      "Soak wheat overnight.",
      "Layer meat and wheat in a pot, season with salt.",
      "Add water to cover and cook slowly for several hours until soft.",
      "Serve warm with a drizzle of ghee."
    ]
  },
  {
    name: "Shawarma",
    diet: ["Non-Vegetarian"],
    region: "UAE",
    calories: 400,
    protein: 25,
    fat: 15,
    carbs: 40,
    image: "/assets/images/shawarma.jpg",
    description: "Popular street food with marinated meat wrapped in flatbread.",
    ingredients: [
      "300g chicken or beef, thinly sliced",
      "2 pita breads",
      "Lettuce, tomato, onion slices",
      "Garlic sauce or tahini",
      "Spices: cumin, paprika, salt, pepper"
    ],
    instructions: [
      "Marinate meat with spices and cook on a grill or pan.",
      "Warm pita bread and spread sauce inside.",
      "Add cooked meat and vegetables, wrap tightly, and serve."
    ]
  },
  {
    name: "Machboos",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "UAE",
    calories: 500,
    protein: 30,
    fat: 15,
    carbs: 60,
    image: "/assets/images/macboos.jpg",
    description: "Fragrant rice dish cooked with meat and a blend of Emirati spices.",
    ingredients: [
      "1 cup basmati rice",
      "300g chicken or lamb",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "1 tsp baharat spice mix",
      "2 tbsp oil or ghee",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil and sauté onions until golden.",
      "Add meat and brown slightly.",
      "Add tomatoes and spices, cook 5 minutes.",
      "Add rice and water, cover, and cook until rice is tender.",
      "Fluff rice and serve hot."
    ]
  },
  {
    name: "Luqaimat",
    diet: ["Vegetarian"],
    region: "UAE",
    calories: 300,
    protein: 5,
    fat: 12,
    carbs: 45,
    image: "/assets/images/luqaimat.jpg",
    description: "Sweet deep-fried dumplings drizzled with date syrup or honey.",
    ingredients: [
      "1 cup flour",
      "1 tsp yeast",
      "1/4 cup sugar",
      "1/2 cup warm water",
      "Oil for frying",
      "Date syrup or honey for serving"
    ],
    instructions: [
      "Mix flour, yeast, sugar, and water to make batter. Let rise 1 hour.",
      "Heat oil in deep pan.",
      "Drop spoonfuls of batter into hot oil and fry until golden.",
      "Drain and drizzle with syrup before serving."
    ]
  },
  {
    name: "Balaleet",
    diet: ["Vegetarian"],
    region: "UAE",
    calories: 350,
    protein: 10,
    fat: 12,
    carbs: 50,
    image: "/assets/images/balaleet.jpg",
    description: "Sweet saffron noodles served with a spiced omelette.",
    ingredients: [
      "100g vermicelli noodles",
      "2 eggs",
      "1/4 cup sugar",
      "1/4 tsp saffron",
      "1 tsp cardamom",
      "2 tbsp ghee"
    ],
    instructions: [
      "Cook vermicelli in water with saffron until soft.",
      "Drain and sauté with ghee, sugar, and cardamom.",
      "Prepare a thin omelette and place on top of the noodles.",
      "Serve warm."
    ]
  },
  {
    name: "Harees Sweet Variation",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "UAE",
    calories: 400,
    protein: 6,
    fat: 10,
    carbs: 75,
    image: "/assets/images/sweet.jpg",
    description: "Sweet wheat porridge often served during Ramadan with sugar and ghee.",
    ingredients: [
      "1 cup wheat grains",
      "4 cups milk",
      "1/2 cup sugar",
      "1 tsp ghee",
      "1/2 tsp cardamom powder"
    ],
    instructions: [
      "Soak wheat overnight.",
      "Cook wheat in milk over medium heat until soft and thick.",
      "Stir in sugar, ghee, and cardamom.",
      "Serve warm as a dessert or breakfast."
    ]
  }
],

Pakistan: [
  {
    name: "Biryani",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 600,
    protein: 35,
    fat: 20,
    carbs: 70,
    image: "/assets/images/biryani.jpg",
    video: "https://www.youtube.com/embed/uFa6urPkK4c",
    description: "Spiced rice dish with chicken or beef, a Pakistani classic.",
    ingredients: [
      "2 cups basmati rice",
      "500g chicken or beef",
      "2 onions, sliced",
      "2 tomatoes, chopped",
      "2 tbsp biryani spice mix",
      "4 cups water",
      "Salt to taste",
      "2 tbsp oil"
    ],
    instructions: [
      "Heat oil and fry onions until golden.",
      "Add meat and brown slightly.",
      "Add tomatoes and biryani spices, cook 5 minutes.",
      "Add rice and water, cook covered until rice is tender.",
      "Serve hot garnished with fried onions."
    ]
  },
  {
    name: "Nihari",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 550,
    protein: 40,
    fat: 25,
    carbs: 20,
    image: "/assets/images/nihari.jpg",
    video: [
           "https://www.youtube.com/embed/IChGmqJEwZo",
           "https://www.youtube.com/embed/1Kd3mhopYaE"
    ],
    description: "Slow-cooked beef stew, rich in spices and flavor, traditional breakfast dish.",
    ingredients: [
      "500g beef shank",
      "2 onions, chopped",
      "1 tbsp ginger-garlic paste",
      "2 tsp nihari spice mix",
      "4 cups water",
      "Salt to taste",
      "2 tbsp oil"
    ],
    instructions: [
      "Heat oil, sauté onions until golden.",
      "Add ginger-garlic paste and beef, brown slightly.",
      "Add nihari spices and water, simmer on low heat for 6–8 hours.",
      "Serve hot with naan or paratha."
    ]
  },
  {
    name: "Chapli Kebab",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 350,
    protein: 25,
    fat: 20,
    carbs: 10,
    image: "/assets/images/chapli-kabab.jpg",
    video: "https://www.youtube.com/embed/rH1Yu8BboFQ",
    description: "Spiced minced meat patties, popular in Khyber Pakhtunkhwa.",
    ingredients: [
      "500g minced beef or lamb",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "2 green chilies, chopped",
      "1 tsp coriander powder",
      "1 tsp cumin powder",
      "Salt and pepper to taste",
      "Oil for frying"
    ],
    instructions: [
      "Mix all ingredients except oil in a bowl.",
      "Shape into flat patties.",
      "Heat oil in a pan and fry kebabs until cooked through and golden.",
      "Serve hot with chutney or yogurt."
    ]
  },

  {
    name: "Chenna Barfi",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 300,
    protein: 8,
    fat: 12,
    carbs: 40,
    image: "/assets/images/barfi.jpg",
    video: "https://www.youtube.com/embed/Aj6tjFCqrx0",
    description: "Soft cottage cheese fudge flavored with cardamom.",
    ingredients: [
      "1 cup chenna (paneer)",
      "1/2 cup sugar",
      "1 tbsp ghee",
      "Cardamom powder"
    ],
    instructions: [
      "Cook chenna with sugar and ghee.",
      "Add cardamom and mix well.",
      "Pour into tray, cool, cut into pieces.",
      "Serve chilled."
    ]
  },

  {
    name: "Sheer Khurma",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 350,
    protein: 8,
    fat: 15,
    carbs: 45,
    image: "/assets/images/sheer.jpg",
    video: "https://www.youtube.com/embed/xMc7bFXDtzk",
    description: "Vermicelli pudding cooked in milk with dates and nuts, served during Eid.",
    ingredients: [
      "1 cup vermicelli",
      "1 liter milk",
      "1/2 cup sugar",
      "Dates, nuts",
      "Cardamom powder"
    ],
    instructions: [
      "Roast vermicelli in ghee.",
      "Boil milk with sugar and cardamom.",
      "Add vermicelli, dates, and nuts, cook until thick.",
      "Serve warm or chilled."
    ]
  },

  {
    name: "Falooda",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 280,
    protein: 6,
    fat: 8,
    carbs: 45,
    image: "/assets/images/falooda.jpg",
    video: "https://www.youtube.com/embed/rGUD9buuK3M",
    description: "Cold dessert drink with vermicelli, milk, rose syrup, and basil seeds.",
    ingredients: [
      "1 cup milk",
      "2 tbsp rose syrup",
      "2 tbsp basil seeds",
      "1/4 cup cooked vermicelli",
      "Ice cream (optional)"
    ],
    instructions: [
      "Soak basil seeds in water until soft.",
      "Mix milk and rose syrup.",
      "Layer vermicelli and basil seeds in glass.",
      "Pour milk mixture and top with ice cream."
    ]
  },

  {
    name: "Rabri",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 320,
    protein: 8,
    fat: 15,
    carbs: 40,
    image: "/assets/images/rabri.jpg",
    video: "https://www.youtube.com/embed/QHoCStnUJj0",
    description: "Sweet condensed milk dessert, creamy and rich.",
    ingredients: [
      "1 liter milk",
      "1/2 cup sugar",
      "Cardamom",
      "Saffron strands"
    ],
    instructions: [
      "Boil milk slowly until it reduces to half.",
      "Add sugar, cardamom, and saffron.",
      "Simmer for 10 minutes, stir continuously.",
      "Serve chilled."
    ]
  },

  {
    name: "Gajar ka Halwa",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 350,
    protein: 6,
    fat: 12,
    carbs: 50,
    image: "/assets/images/gajar.jpg",
    video: "https://www.youtube.com/embed/JTUB_HxUsCM",
    description: "Carrot-based pudding cooked with milk, sugar, and ghee.",
    ingredients: [
      "2 cups grated carrots",
      "1 cup milk",
      "1/2 cup sugar",
      "2 tbsp ghee",
      "Cardamom"
    ],
    instructions: [
      "Cook carrots in milk until soft.",
      "Add sugar, ghee, and cardamom.",
      "Cook until mixture thickens.",
      "Serve warm or chilled."
    ]
  },

{
    name: "Khajoor ki Barfi",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 360,
    protein: 7,
    fat: 15,
    carbs: 50,
    image: "/assets/images/khajoor.jpg",
    video: "https://www.youtube.com/embed/6jBzKvQBZAU",
    description: "Date-based sweet fudge, nutritious and traditional.",
    ingredients: [
      "1 cup dates, chopped",
      "1/2 cup ghee",
      "1/4 cup nuts",
      "Cardamom powder"
    ],
    instructions: [
      "Cook dates with ghee until soft.",
      "Add nuts and cardamom, mix well.",
      "Pour into tray, flatten and cool.",
      "Cut into squares."
    ]
  },

  {
    name: "Balochi Halwa",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 340,
    protein: 6,
    fat: 14,
    carbs: 50,
    image: "/assets/images/halwa.jpg",
    video: "https://www.youtube.com/embed/__aLP9JZVh0",
    description: "Traditional sweet from Balochistan made with wheat, sugar, and ghee.",
    ingredients: [
      "1 cup wheat flour",
      "1 cup sugar",
      "1/2 cup ghee",
      "Cardamom powder"
    ],
    instructions: [
      "Roast wheat flour in ghee.",
      "Add sugar and cook until mixture thickens.",
      "Add cardamom and stir well.",
      "Serve warm."
    ]
  },

  {
    name: "Shahi Tukray",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 320,
    protein: 7,
    fat: 14,
    carbs: 45,
    image: "/assets/images/shahi.jpg",
    video: "https://www.youtube.com/embed/S0N5GoRTs1U",
    description: "Fried bread dessert soaked in milk and sugar, garnished with nuts.",
    ingredients: [
      "4 slices bread",
      "1 cup milk",
      "1/4 cup sugar",
      "Nuts for garnish",
      "Ghee for frying"
    ],
    instructions: [
      "Fry bread slices in ghee.",
      "Boil milk with sugar.",
      "Soak fried bread in milk.",
      "Garnish with nuts and serve."
    ]
  },
  {
    name: "Aloo Keema",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 450,
    protein: 30,
    fat: 20,
    carbs: 35,
    image: "/assets/images/aloo-kema.jpg",
    video: "https://www.youtube.com/embed/ewat8Dt52l8",
    description: "Minced meat cooked with potatoes and spices, served with roti or rice.",
    ingredients: [
      "300g minced beef or lamb",
      "2 potatoes, diced",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "1 tsp chili powder",
      "1 tsp turmeric",
      "Salt and oil as needed"
    ],
    instructions: [
      "Heat oil and sauté onions until golden.",
      "Add meat and cook until browned.",
      "Add tomatoes, spices, and potatoes.",
      "Simmer until potatoes are tender.",
      "Serve hot with roti or rice."
    ]
  },
  {
    name: "Saag",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 300,
    protein: 10,
    fat: 15,
    carbs: 35,
    image: "/assets/images/saag.jpg",
    video: "https://www.youtube.com/embed/XH2_pWrguvI",
    description: "Spinach-based dish flavored with spices, often served with makki ki roti.",
    ingredients: [
      "500g spinach leaves, washed",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "1 tsp ginger, minced",
      "1 tsp chili powder",
      "Salt to taste",
      "2 tbsp oil"
    ],
    instructions: [
      "Heat oil and sauté onions, garlic, and ginger.",
      "Add spinach and cook until wilted.",
      "Add spices and simmer 5 minutes.",
      "Serve hot with cornmeal flatbread."
    ]
  },
  {
    name: "Gulab Jamun",
    diet: ["Vegetarian"],
    region: "Pakistan",
    calories: 350,
    protein: 6,
    fat: 15,
    carbs: 50,
    image: "/assets/images/gulab-jamun.jpg",
    video: "https://www.youtube.com/embed/5MUQ840KTHY",
    description: "Sweet deep-fried milk-based dumplings soaked in sugar syrup.",
    ingredients: [
      "1 cup milk powder",
      "1/4 cup flour",
      "2 tbsp ghee",
      "1/4 cup milk",
      "Sugar syrup for soaking",
      "Oil for frying"
    ],
    instructions: [
      "Mix milk powder, flour, ghee, and milk to form dough.",
      "Shape into small balls.",
      "Heat oil and fry until golden brown.",
      "Soak fried balls in warm sugar syrup before serving."
    ]
  },

  /* ---------- NEW RECIPES ---------- */

  {
    name: "Chicken Karahi",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 500,
    protein: 35,
    fat: 30,
    carbs: 15,
    image: "/assets/images/karahi.jpg",
    video: "https://www.youtube.com/embed/3d6DrdOEuY4",
    description: "Spicy tomato-based chicken curry cooked in a wok.",
    ingredients: [
      "500g chicken",
      "3 tomatoes, chopped",
      "2 green chilies",
      "1 tbsp ginger-garlic paste",
      "Salt and spices",
      "3 tbsp oil"
    ],
    instructions: [
      "Heat oil and add chicken.",
      "Add ginger-garlic paste and spices.",
      "Add tomatoes and cook until oil separates.",
      "Serve hot."
    ]
  },
  {
    name: "Haleem",
    diet: ["Non-Vegetarian"],
    region: "Pakistan",
    calories: 650,
    protein: 45,
    fat: 25,
    carbs: 50,
    image: "/assets/images/haleem.jpg",
    video: "https://www.youtube.com/embed/msNXcz5jV0I",
    description: "Slow-cooked lentils, wheat, and meat blended into a thick stew.",
    ingredients: [
      "500g beef or chicken",
      "1 cup mixed lentils",
      "1/2 cup wheat",
      "2 onions",
      "Haleem spice mix",
      "Salt and oil"
    ],
    instructions: [
      "Cook meat, lentils, and wheat until soft.",
      "Blend slightly.",
      "Simmer with spices.",
      "Serve hot."
    ]
  },
  {
    name: "Pulao",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 550,
    protein: 30,
    fat: 18,
    carbs: 65,
    image: "/assets/images/pulao.jpg",
    video: "https://www.youtube.com/embed/T_3m0GXM-_c",
    description: "Mildly spiced rice cooked with meat and whole spices.",
    ingredients: [
      "2 cups basmati rice",
      "500g beef or chicken",
      "Whole spices",
      "Salt and oil"
    ],
    instructions: [
      "Cook meat with spices.",
      "Add rice and water.",
      "Cook until rice is fluffy."
    ]
  },
  {
    name: "Daal Chawal",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 400,
    protein: 18,
    fat: 10,
    carbs: 60,
    image: "/assets/images/daal.jpg",
    video: "https://www.youtube.com/embed/vra6CfTfEks",
    description: "Comfort food made with lentils served over rice.",
    ingredients: [
      "1 cup lentils",
      "1 onion",
      "Garlic",
      "Turmeric",
      "Salt",
      "Rice"
    ],
    instructions: [
      "Cook lentils with spices.",
      "Prepare rice.",
      "Serve together."
    ]
  },
  {
    name: "Chicken Tikka",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 300,
    protein: 28,
    fat: 15,
    carbs: 8,
    image: "/assets/images/tikka.jpg",
    video: "https://www.youtube.com/embed/5EAgEwjHaSk",
    description: "Marinated chicken grilled until smoky and tender.",
    ingredients: [
      "500g chicken",
      "Yogurt",
      "Tikka spices",
      "Lemon juice"
    ],
    instructions: [
      "Marinate chicken for 4 hours.",
      "Grill until cooked.",
      "Serve hot."
    ]
  },
  {
    name: "Paratha",
    diet: ["Vegetarian"],
    region: "Pakistan",
    calories: 280,
    protein: 6,
    fat: 12,
    carbs: 35,
    image: "/assets/images/paratha.jpg",
    video: "https://www.youtube.com/embed/0EIHyVBAD_I",
    description: "Layered flatbread fried until crispy.",
    ingredients: [
      "2 cups wheat flour",
      "Water",
      "Salt",
      "Oil"
    ],
    instructions: [
      "Knead dough.",
      "Roll and layer.",
      "Cook on pan."
    ]
  },
  {
    name: "Samosa",
    diet: ["Vegetarian"],
    region: "Pakistan",
    calories: 250,
    protein: 5,
    fat: 14,
    carbs: 28,
    image: "/assets/images/samosa.jpg",
    video: "https://www.youtube.com/embed/RWWkES72DRQ",
    description: "Crispy fried pastry filled with spiced potatoes.",
    ingredients: [
      "Potatoes",
      "Flour",
      "Green peas",
      "Spices",
      "Oil"
    ],
    instructions: [
      "Prepare filling.",
      "Fill pastry.",
      "Deep fry until golden."
    ]
  },
  {
    name: "Kheer",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 320,
    protein: 8,
    fat: 10,
    carbs: 45,
    image: "/assets/images/kheer.jpg",
    video: "https://www.youtube.com/embed/k6i2t2OPO-8",
    description: "Rice pudding cooked with milk and sugar.",
    ingredients: [
      "Milk",
      "Rice",
      "Sugar",
      "Cardamom"
    ],
    instructions: [
      "Cook rice in milk.",
      "Add sugar and cardamom.",
      "Simmer until thick."
    ]
  },
  {
    name: "Pakora",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 200,
    protein: 6,
    fat: 10,
    carbs: 22,
    image: "/assets/images/pakoras.jpg",
    video: "https://www.youtube.com/embed/ref4lsPJ_r4",
    description: "Crispy gram-flour fritters.",
    ingredients: [
      "Gram flour",
      "Onion",
      "Spinach",
      "Spices",
      "Oil"
    ],
    instructions: [
      "Prepare batter.",
      "Deep fry spoonfuls.",
      "Serve hot."
    ]
  },
  {
    name: "Lassi",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Pakistan",
    calories: 180,
    protein: 6,
    fat: 5,
    carbs: 25,
    image: "/assets/images/lassi.jpg",
    video: "https://www.youtube.com/embed/eb2cawdAfhU",
    description: "Refreshing yogurt-based drink.",
    ingredients: [
      "Yogurt",
      "Water",
      "Sugar or salt"
    ],
    instructions: [
      "Blend ingredients.",
      "Serve chilled."
    ]
  }
],


Qatar: [
  {
    name: "Machbous",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Qatar",
    calories: 550,
    protein: 35,
    fat: 18,
    carbs: 60,
    image: "/assets/images/qater.jpg",
    description: "Spiced rice dish with meat or fish, traditional Qatari cuisine.",
    ingredients: [
      "2 cups basmati rice",
      "500g chicken or fish",
      "2 onions, chopped",
      "2 tomatoes, chopped",
      "2 tbsp machbous spice mix",
      "4 cups water",
      "Salt to taste",
      "2 tbsp oil"
    ],
    instructions: [
      "Heat oil and sauté onions until golden.",
      "Add meat or fish and cook slightly.",
      "Add tomatoes and machbous spice mix, cook 5 minutes.",
      "Add rice and water, cook covered until rice is tender.",
      "Serve hot."
    ]
  },
  {
    name: "Thareed",
    diet: ["Non-Vegetarian"],
    region: "Qatar",
    calories: 500,
    protein: 30,
    fat: 15,
    carbs: 55,
    image: "/assets/images/thareed.jpg",
    description: "Qatari stew with bread, meat, and vegetables.",
    ingredients: [
      "500g chicken or lamb",
      "2 onions, chopped",
      "2 tomatoes, chopped",
      "2 carrots, chopped",
      "4 pieces of Arabic bread",
      "2 tbsp thareed spice mix",
      "4 cups water",
      "Salt and oil"
    ],
    instructions: [
      "Heat oil and sauté onions until soft.",
      "Add meat and brown slightly.",
      "Add tomatoes, carrots, and spice mix. Simmer 20 minutes.",
      "Add bread pieces and water, cook until bread softens.",
      "Serve hot."
    ]
  },
  {
    name: "Harees",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Qatar",
    calories: 480,
    protein: 25,
    fat: 15,
    carbs: 55,
    image: "/assets/images/qatter.jpg",
    description: "Slow-cooked wheat and meat porridge, often served during Ramadan.",
    ingredients: [
      "1 cup cracked wheat",
      "500g chicken or lamb",
      "4 cups water",
      "1 tsp salt",
      "1/2 tsp black pepper",
      "2 tbsp ghee or oil"
    ],
    instructions: [
      "Soak wheat for 30 minutes.",
      "Cook meat in water until tender.",
      "Add wheat, salt, and pepper, simmer and stir until thick porridge forms.",
      "Add ghee before serving."
    ]
  },
  {
    name: "Balaleet",
    diet: ["Vegetarian"],
    region: "Qatar",
    calories: 400,
    protein: 8,
    fat: 15,
    carbs: 60,
    image: "/assets/images/ballaleet.jpg",
    description: "Sweet vermicelli with saffron and cardamom, a traditional Qatari breakfast.",
    ingredients: [
      "1 cup vermicelli",
      "1/2 cup sugar",
      "1/4 tsp saffron threads",
      "1/2 tsp cardamom powder",
      "2 tbsp ghee",
      "1 cup water"
    ],
    instructions: [
      "Heat ghee and roast vermicelli until golden.",
      "Boil water with saffron, cardamom, and sugar.",
      "Add roasted vermicelli to the sweetened water, cook until soft.",
      "Serve warm."
    ]
  },
  {
    name: "Saloona",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Qatar",
    calories: 450,
    protein: 30,
    fat: 15,
    carbs: 40,
    image: "/assets/images/saloona.jpg",
    description: "Spiced meat and vegetable stew served with rice or bread.",
    ingredients: [
      "500g lamb or chicken",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "2 potatoes, diced",
      "2 carrots, sliced",
      "2 tbsp saloona spice mix",
      "4 cups water",
      "2 tbsp oil"
    ],
    instructions: [
      "Heat oil and sauté onions until golden.",
      "Add meat and brown slightly.",
      "Add vegetables and spice mix, cook 5 minutes.",
      "Add water, simmer until meat and vegetables are tender.",
      "Serve hot with rice or bread."
    ]
  },
  {
    name: "Karak Chai",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Qatar",
    calories: 150,
    protein: 3,
    fat: 5,
    carbs: 20,
    image: "/assets/images/chai.jpg",
    description: "Strong Qatari tea with milk and spices, popular all day.",
    ingredients: [
      "1 cup water",
      "1 tsp black tea leaves",
      "1/2 cup milk",
      "2 tsp sugar",
      "1/4 tsp cardamom powder"
    ],
    instructions: [
      "Boil water and add tea leaves and cardamom.",
      "Simmer 2–3 minutes, add milk and sugar.",
      "Boil again for 2 minutes, strain and serve hot."
    ]
  }
],

"Saudi Arabia": [
  {
    name: "Kabsa",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Saudi Arabia",
    calories: 600,
    protein: 35,
    fat: 20,
    carbs: 70,
    image: "/assets/images/kabsa.jpg",
    description: "Fragrant rice dish with chicken or lamb, spiced with traditional Saudi flavors.",
    ingredients: [
      "2 cups basmati rice",
      "500g chicken or lamb",
      "2 onions, chopped",
      "2 tomatoes, chopped",
      "2 tbsp kabsa spice mix",
      "4 cups water",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil and sauté onions until golden.",
      "Add meat and brown slightly.",
      "Add tomatoes and kabsa spice mix, cook 5 minutes.",
      "Add rice and water, cook covered until rice is tender.",
      "Serve hot."
    ]
  },
  {
    name: "Jareesh",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Saudi Arabia",
    calories: 500,
    protein: 30,
    fat: 15,
    carbs: 55,
    image: "/assets/images/jareesh.jpg",
    description: "Crushed wheat cooked with meat and spices, traditional comfort food.",
    ingredients: [
      "2 cups cracked wheat",
      "300g lamb or chicken",
      "1 onion, chopped",
      "4 cups water",
      "2 tbsp ghee or oil",
      "1 tsp salt",
      "1/2 tsp black pepper"
    ],
    instructions: [
      "Heat ghee and sauté onion until soft.",
      "Add meat and brown slightly.",
      "Add water and cracked wheat, simmer until thickened.",
      "Season with salt and pepper and serve hot."
    ]
  },
  {
    name: "Mutabbaq",
    diet: ["Non-Vegetarian"],
    region: "Saudi Arabia",
    calories: 400,
    protein: 15,
    fat: 20,
    carbs: 40,
    image: "/assets/images/mutabbaq.jpg",
    description: "Stuffed savory pastry with meat and spices, popular street food.",
    ingredients: [
      "4 sheets of thin dough",
      "200g minced meat",
      "1 onion, chopped",
      "1 tsp cumin",
      "1 tsp coriander",
      "Salt and pepper to taste",
      "Oil for frying"
    ],
    instructions: [
      "Cook minced meat with onion, cumin, coriander, salt, and pepper until done.",
      "Place filling on dough and fold into a square.",
      "Fry in oil until golden and crispy.",
      "Serve hot."
    ]
  },
  {
    name: "Samboosa",
    diet: ["Non-Vegetarian"],
    region: "Saudi Arabia",
    calories: 250,
    protein: 10,
    fat: 12,
    carbs: 25,
    image: "/assets/images/samboosa.jpg",
    description: "Savory pastry triangles filled with meat or vegetables, popular during Ramadan.",
    ingredients: [
      "Samboosa pastry sheets",
      "200g minced meat or vegetables",
      "1 onion, chopped",
      "1 tsp spices (cumin, coriander)",
      "Oil for frying",
      "Salt to taste"
    ],
    instructions: [
      "Cook filling with onion, meat/vegetables, spices, and salt.",
      "Place filling on pastry sheets and fold into triangles.",
      "Fry in oil until golden brown.",
      "Serve warm."
    ]
  },
  {
    name: "Harees",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Saudi Arabia",
    calories: 480,
    protein: 25,
    fat: 15,
    carbs: 55,
    image: "/assets/images/saudi.jpg",
    description: "Slow-cooked wheat and meat porridge, traditional dish during Ramadan.",
    ingredients: [
      "1 cup cracked wheat",
      "500g chicken or lamb",
      "4 cups water",
      "1 tsp salt",
      "1/2 tsp black pepper",
      "2 tbsp ghee or oil"
    ],
    instructions: [
      "Soak wheat for 30 minutes.",
      "Cook meat in water until tender.",
      "Add wheat, salt, and pepper. Simmer and stir until porridge forms.",
      "Add ghee before serving."
    ]
  },
  {
    name: "Gursan",
    diet: ["Non-Vegetarian"],
    region: "Saudi Arabia",
    calories: 520,
    protein: 30,
    fat: 18,
    carbs: 60,
    image: "/assets/images/gursan.jpg",
    description: "Traditional Saudi dish with thin bread, meat, and vegetables.",
    ingredients: [
      "Thin flatbread",
      "500g lamb or chicken",
      "2 onions, chopped",
      "2 tomatoes, chopped",
      "2 carrots, sliced",
      "2 tbsp gursan spice mix",
      "4 cups water",
      "2 tbsp oil"
    ],
    instructions: [
      "Heat oil and sauté onions until golden.",
      "Add meat and brown slightly.",
      "Add vegetables and spice mix, cook 5 minutes.",
      "Layer bread pieces with meat and vegetables in a pot.",
      "Add water and simmer until everything is tender."
    ]
  }
],

"Kuwait": [
  {
    name: "Machboos",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Kuwait",
    calories: 600,
    protein: 35,
    fat: 20,
    carbs: 65,
    image: "/assets/images/kuwait.jpg",
    description: "Spiced rice dish with chicken or lamb, similar to biryani but Kuwaiti style.",
    ingredients: [
      "2 cups basmati rice",
      "500g chicken or lamb",
      "2 onions, chopped",
      "2 tomatoes, chopped",
      "2 tbsp machboos spice mix",
      "4 cups water",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil and sauté onions until golden.",
      "Add meat and brown slightly.",
      "Add tomatoes and machboos spice mix, cook 5 minutes.",
      "Add rice and water, cook covered until rice is tender.",
      "Serve hot."
    ]
  },
  {
    name: "Mutabbaq Samak",
    diet: ["Non-Vegetarian"],
    region: "Kuwait",
    calories: 450,
    protein: 30,
    fat: 18,
    carbs: 35,
    image: "/assets/images/samak.jpg",
    description: "Kuwaiti-style fish dish with spices and rice.",
    ingredients: [
      "500g white fish fillets",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "1 tsp cumin",
      "1 tsp coriander",
      "2 tbsp oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Heat oil and sauté onion until soft.",
      "Add fish fillets and cook until lightly browned.",
      "Add tomatoes, cumin, coriander, salt, and pepper, cook 5–7 minutes.",
      "Serve with rice."
    ]
  },
  {
    name: "Gers Ogaily",
    diet: ["Vegetarian"],
    region: "Kuwait",
    calories: 300,
    protein: 5,
    fat: 12,
    carbs: 45,
    image: "/assets/images/gres.jpg",
    description: "Traditional Kuwaiti sweet cake flavored with cardamom and saffron.",
    ingredients: [
      "2 cups flour",
      "1 cup sugar",
      "1/2 cup ghee",
      "2 eggs",
      "1/2 tsp saffron",
      "1/2 tsp cardamom powder",
      "1 tsp baking powder"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Mix flour, baking powder, saffron, and cardamom.",
      "Beat eggs with sugar, add ghee, then fold in dry ingredients.",
      "Pour into baking pan and bake 25–30 minutes.",
      "Cool and serve."
    ]
  },
  {
    name: "Kuwaiti Lamb Soup (Marag)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Kuwait",
    calories: 400,
    protein: 25,
    fat: 18,
    carbs: 20,
    image: "/assets/images/lamb.jpg",
    description: "Hearty lamb soup with vegetables and traditional Kuwaiti spices.",
    ingredients: [
      "500g lamb, cubed",
      "1 onion, chopped",
      "2 carrots, chopped",
      "2 potatoes, cubed",
      "2 tbsp oil",
      "1 tsp cumin",
      "4 cups water",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Heat oil and sauté onion until soft.",
      "Add lamb cubes and brown slightly.",
      "Add carrots, potatoes, cumin, salt, and pepper.",
      "Pour water and simmer until meat and vegetables are tender.",
      "Serve hot."
    ]
  },
  {
    name: "Balaleet",
    diet: ["Vegetarian"],
    region: "Kuwait",
    calories: 350,
    protein: 8,
    fat: 12,
    carbs: 50,
    image: "/assets/images/balalet.jpg",
    description: "Sweet vermicelli dessert flavored with saffron, cardamom, and rosewater.",
    ingredients: [
      "1 cup vermicelli",
      "1/2 cup sugar",
      "1/4 tsp saffron",
      "1/2 tsp cardamom",
      "2 tbsp rosewater",
      "2 tbsp ghee"
    ],
    instructions: [
      "Roast vermicelli in ghee until golden.",
      "Add water, sugar, saffron, and cardamom, cook until soft.",
      "Add rosewater, stir, and serve warm."
    ]
  },
  {
    name: "Kuwaiti Date Dessert",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Kuwait",
    calories: 300,
    protein: 4,
    fat: 10,
    carbs: 50,
    image: "/assets/images/dates.jpg",
    description: "Sweet date-based dessert, often served during festive occasions.",
    ingredients: [
      "200g dates, pitted and chopped",
      "1/2 cup almonds, chopped",
      "1/4 cup ghee",
      "1 tsp cardamom",
      "1/4 cup powdered sugar"
    ],
    instructions: [
      "Heat ghee and sauté almonds until lightly toasted.",
      "Add chopped dates and cook 5 minutes.",
      "Add cardamom and powdered sugar, stir well.",
      "Serve warm or chilled."
    ]
  }
],

"Oman": [
  {
    name: "Shuwa",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Oman",
    calories: 700,
    protein: 40,
    fat: 35,
    carbs: 50,
    image: "/assets/images/shuwa.jpg",
    description: "Slow-cooked marinated lamb traditionally prepared for festive occasions.",
    ingredients: [
      "1 kg lamb shoulder",
      "5 cloves garlic, minced",
      "2 tsp cumin",
      "2 tsp coriander",
      "1 tsp turmeric",
      "2 tbsp vinegar",
      "Salt and pepper to taste",
      "Banana leaves or foil for wrapping"
    ],
    instructions: [
      "Mix garlic, spices, vinegar, salt, and pepper to make marinade.",
      "Rub marinade over lamb and wrap in banana leaves or foil.",
      "Cook in a low oven or pit for 24 hours until tender.",
      "Unwrap and serve hot."
    ]
  },
  {
    name: "Mashuai",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Oman",
    calories: 500,
    protein: 35,
    fat: 20,
    carbs: 40,
    image: "/assets/images/mas.jpg",
    description: "Omani-style spiced grilled kingfish served with rice.",
    ingredients: [
      "500g kingfish fillet",
      "2 tbsp lemon juice",
      "1 tsp turmeric",
      "1 tsp cumin",
      "1 tsp coriander",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Marinate fish with lemon juice, turmeric, cumin, coriander, and salt.",
      "Heat oil in pan and sear fish on both sides until cooked.",
      "Serve with steamed rice."
    ]
  },
  {
    name: "Omani Halwa",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Oman",
    calories: 350,
    protein: 4,
    fat: 12,
    carbs: 60,
    image: "/assets/images/oman.jpg",
    description: "Sweet, sticky dessert made from sugar, ghee, rosewater, and nuts.",
    ingredients: [
      "2 cups sugar",
      "1/2 cup ghee",
      "1/4 cup water",
      "2 tbsp rosewater",
      "1/4 cup chopped almonds",
      "1/4 tsp saffron"
    ],
    instructions: [
      "Boil sugar and water until dissolved.",
      "Add ghee slowly, stir continuously.",
      "Add rosewater, saffron, and almonds.",
      "Cook until thickened and glossy, then let cool and set."
    ]
  },
  {
    name: "Majboos Rice",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Oman",
    calories: 550,
    protein: 30,
    fat: 15,
    carbs: 70,
    image: "/assets/images/rice.jpg",
    description: "Spiced rice dish with chicken or lamb, similar to biryani.",
    ingredients: [
      "2 cups basmati rice",
      "500g chicken",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "2 tsp baharat spice mix",
      "3 cups water",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil and sauté onion until golden.",
      "Add chicken and cook until slightly browned.",
      "Add tomatoes and baharat, cook 5 minutes.",
      "Add rice and water, cook covered until rice is tender.",
      "Serve hot."
    ]
  },
  {
    name: "Mashakl",
    diet: ["Vegetarian"],
    region: "Oman",
    calories: 300,
    protein: 6,
    fat: 10,
    carbs: 50,
    image: "/assets/images/maskal.jpg",
    description: "Traditional Omani sweet made from flour, sugar, ghee, and cardamom.",
    ingredients: [
      "2 cups all-purpose flour",
      "1 cup sugar",
      "1/4 cup ghee",
      "1 tsp cardamom powder",
      "1/2 cup water"
    ],
    instructions: [
      "Mix flour and ghee until crumbly.",
      "Add sugar, cardamom, and water gradually to form dough.",
      "Shape into small rounds and bake at 180°C for 15–20 minutes.",
      "Cool and serve."
    ]
  },
  {
    name: "Laban Bil Karshouf",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Oman",
    calories: 250,
    protein: 8,
    fat: 10,
    carbs: 30,
    image: "/assets/images/laban.jpg",
    description: "Omani yogurt and artichoke stew, served as a light meal.",
    ingredients: [
      "2 cups yogurt",
      "2 artichokes, chopped",
      "1 onion, chopped",
      "2 tbsp olive oil",
      "1 tsp turmeric",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Heat oil and sauté onion until soft.",
      "Add artichokes and turmeric, cook 5 minutes.",
      "Stir in yogurt, season with salt and pepper.",
      "Simmer gently for 10 minutes and serve."
    ]
  }
],

"Malaysia": [
  {
    name: "Nasi Lemak",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Malaysia",
    calories: 550,
    protein: 20,
    fat: 25,
    carbs: 60,
    image: "/assets/images/lemak.jpg",
    description: "Malaysia's national dish of fragrant coconut rice served with sambal, anchovies, peanuts, and boiled egg.",
    ingredients: [
      "1 cup coconut milk",
      "1 cup rice",
      "1 boiled egg",
      "2 tbsp roasted peanuts",
      "2 tbsp fried anchovies",
      "Sambal sauce"
    ],
    instructions: [
      "Cook rice with coconut milk until fluffy.",
      "Arrange rice on a plate with boiled egg, peanuts, anchovies, and sambal.",
      "Serve warm."
    ]
  },
  {
    name: "Char Kway Teow",
    diet: ["Non-Vegetarian"],
    region: "Malaysia",
    calories: 600,
    protein: 25,
    fat: 30,
    carbs: 60,
    image: "/assets/images/teow.jpg",
    description: "Stir-fried flat rice noodles with shrimp, Chinese sausage, eggs, and bean sprouts.",
    ingredients: [
      "200g flat rice noodles",
      "100g shrimp, peeled",
      "1 Chinese sausage, sliced",
      "2 eggs",
      "1 cup bean sprouts",
      "2 tbsp soy sauce",
      "2 tbsp oil"
    ],
    instructions: [
      "Heat oil in a wok and stir-fry shrimp and sausage.",
      "Push ingredients to side, scramble eggs.",
      "Add noodles, soy sauce, and bean sprouts. Stir-fry until cooked.",
      "Serve hot."
    ]
  },
  {
    name: "Rendang Daging",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Malaysia",
    calories: 650,
    protein: 35,
    fat: 40,
    carbs: 30,
    image: "/assets/images/dag.jpg",
    description: "Spicy slow-cooked beef in coconut milk and rich Malaysian spices.",
    ingredients: [
      "500g beef, cubed",
      "1 cup coconut milk",
      "3 cloves garlic",
      "1 onion",
      "2 tbsp rendang spice paste",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil and sauté garlic and onion.",
      "Add beef and brown.",
      "Add spice paste and coconut milk, simmer 1–2 hours until tender.",
      "Serve with rice."
    ]
  },
  {
    name: "Laksa",
    diet: ["Non-Vegetarian"],
    region: "Malaysia",
    calories: 500,
    protein: 20,
    fat: 20,
    carbs: 60,
    image: "/assets/images/laksa.jpg",
    description: "Spicy noodle soup with coconut milk, prawns, and fresh herbs.",
    ingredients: [
      "200g rice noodles",
      "100g prawns, peeled",
      "2 cups coconut milk",
      "2 tbsp laksa paste",
      "1 lime, juiced",
      "Fresh coriander"
    ],
    instructions: [
      "Cook noodles according to package.",
      "Boil coconut milk with laksa paste, add prawns and cook until done.",
      "Pour soup over noodles and garnish with lime and coriander.",
      "Serve hot."
    ]
  },
  {
    name: "Roti Canai",
    diet: ["Vegetarian"],
    region: "Malaysia",
    calories: 300,
    protein: 8,
    fat: 15,
    carbs: 35,
    image: "/assets/images/roti.jpg",
    description: "Flaky Malaysian flatbread, crispy on the outside and soft on the inside.",
    ingredients: [
      "2 cups all-purpose flour",
      "1/2 tsp salt",
      "1/2 cup water",
      "2 tbsp ghee or oil"
    ],
    instructions: [
      "Mix flour, salt, and water to make a dough.",
      "Rest dough for 30 minutes.",
      "Roll into thin layers, fold, and cook on a hot skillet with ghee until golden brown.",
      "Serve with curry."
    ]
  },
  {
    name: "Teh Tarik",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Malaysia",
    calories: 150,
    protein: 2,
    fat: 5,
    carbs: 25,
    image: "/assets/images/teh.jpg",
    description: "Pulled milk tea, sweet and frothy, popular in Malaysian cafes.",
    ingredients: [
      "1 cup strong black tea",
      "1/2 cup condensed milk",
      "Sugar to taste"
    ],
    instructions: [
      "Brew strong tea and mix with condensed milk and sugar.",
      "Pour tea back and forth between two containers to create froth.",
      "Serve hot."
    ]
  }
],

"Turkey": [
  {
    name: "Kebap (Adana Kebab)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Turkey",
    calories: 550,
    protein: 35,
    fat: 30,
    carbs: 25,
    image: "/assets/images/kep.jpg",
    description: "Spicy minced meat skewers grilled over charcoal, a Turkish classic.",
    ingredients: [
      "500g ground lamb or beef",
      "1 onion, grated",
      "1 tsp paprika",
      "1 tsp red pepper flakes",
      "Salt and pepper",
      "Skewers"
    ],
    instructions: [
      "Mix meat with onion, spices, salt, and pepper.",
      "Shape onto skewers and grill over medium-high heat until cooked.",
      "Serve with flatbread and salad."
    ]
  },
  {
    name: "Lahmacun",
    diet: ["Non-Vegetarian"],
    region: "Turkey",
    calories: 400,
    protein: 15,
    fat: 12,
    carbs: 55,
    image: "/assets/images/lah.jpg",
    description: "Thin Turkish flatbread topped with minced meat, vegetables, and herbs.",
    ingredients: [
      "Pizza dough",
      "200g ground beef or lamb",
      "1 onion, chopped",
      "1 tomato, chopped",
      "1/2 cup parsley, chopped",
      "1 tsp paprika",
      "Salt and pepper"
    ],
    instructions: [
      "Preheat oven to 220°C (430°F).",
      "Mix meat, vegetables, and spices.",
      "Spread mixture thinly over dough.",
      "Bake for 8–10 minutes until crust is crisp.",
      "Serve hot with lemon wedges."
    ]
  },
  {
    name: "Menemen",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Turkey",
    calories: 250,
    protein: 12,
    fat: 18,
    carbs: 10,
    image: "/assets/images/memen.jpg",
    description: "Turkish scrambled eggs with tomatoes, peppers, and spices, often eaten for breakfast.",
    ingredients: [
      "3 eggs",
      "2 tomatoes, chopped",
      "1 green pepper, chopped",
      "1 onion, chopped",
      "2 tbsp olive oil",
      "Salt and pepper"
    ],
    instructions: [
      "Heat olive oil in a pan and sauté onions and peppers until soft.",
      "Add tomatoes and cook until slightly reduced.",
      "Crack eggs into the pan, stir gently, season, and cook until just set.",
      "Serve warm with bread."
    ]
  },
  {
    name: "Baklava",
    diet: ["Vegetarian"],
    region: "Turkey",
    calories: 450,
    protein: 6,
    fat: 25,
    carbs: 50,
    image: "/assets/images/bak.jpg",
    description: "Sweet, flaky pastry made of layers of phyllo dough, nuts, and syrup.",
    ingredients: [
      "1 package phyllo dough",
      "200g walnuts, chopped",
      "100g butter, melted",
      "1 cup sugar",
      "1/2 cup water",
      "2 tbsp lemon juice"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Layer phyllo sheets, brushing with butter, and sprinkle walnuts between layers.",
      "Cut into squares and bake for 30–35 minutes until golden.",
      "Boil sugar, water, and lemon juice to make syrup, pour over baklava when hot.",
      "Cool and serve."
    ]
  },
  {
    name: "Dolma (Stuffed Grape Leaves)",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Turkey",
    calories: 300,
    protein: 8,
    fat: 12,
    carbs: 40,
    image: "/assets/images/dolma.jpg",
    description: "Grape leaves stuffed with rice, pine nuts, and herbs.",
    ingredients: [
      "20 grape leaves",
      "1 cup rice",
      "1 onion, chopped",
      "2 tbsp pine nuts",
      "1/2 cup olive oil",
      "Salt, pepper, and spices"
    ],
    instructions: [
      "Sauté onion and pine nuts in olive oil, mix with rice and spices.",
      "Place a spoonful of mixture on each grape leaf and roll tightly.",
      "Place in a pot, add water to cover, simmer 40 minutes.",
      "Serve warm or at room temperature."
    ]
  },
  {
    name: "Köfte",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Turkey",
    calories: 450,
    protein: 30,
    fat: 25,
    carbs: 15,
    image: "/assets/images/kofte.jpg",
    description: "Turkish meatballs made from ground beef or lamb with herbs and spices.",
    ingredients: [
      "500g ground beef or lamb",
      "1 onion, grated",
      "1/2 cup breadcrumbs (optional)",
      "1 tsp cumin",
      "1 tsp paprika",
      "Salt and pepper",
      "2 tbsp olive oil"
    ],
    instructions: [
      "Mix meat with onion, spices, and breadcrumbs if using.",
      "Shape into small balls or patties.",
      "Heat oil in a pan and fry until cooked through.",
      "Serve with yogurt and salad."
    ]
  }
],

"Germany": [
  {
    name: "Bratwurst",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Germany",
    calories: 400,
    protein: 25,
    fat: 30,
    carbs: 5,
    image: "/assets/images/brat.jpg",
    description: "Grilled German sausage made of pork, beef, or veal, seasoned with spices.",
    ingredients: [
      "4 German sausages (Bratwurst)",
      "1 tbsp oil",
      "Mustard for serving"
    ],
    instructions: [
      "Preheat grill or pan over medium heat.",
      "Brush sausages with oil and grill until browned and cooked through.",
      "Serve hot with mustard and bread."
    ]
  },
  {
    name: "Sauerbraten",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Germany",
    calories: 650,
    protein: 40,
    fat: 35,
    carbs: 30,
    image: "/assets/images/sar.jpg",
    description: "Traditional German pot roast marinated in vinegar and spices.",
    ingredients: [
      "1.5kg beef roast",
      "1 cup vinegar",
      "2 cups water",
      "1 onion, sliced",
      "2 carrots, chopped",
      "2 bay leaves",
      "Spices: cloves, peppercorns, salt"
    ],
    instructions: [
      "Marinate beef with vinegar, water, and spices overnight.",
      "Preheat oven to 160°C (320°F).",
      "Brown beef in a pan, then transfer to a pot with vegetables and marinade.",
      "Cover and roast for 3–4 hours until tender.",
      "Slice and serve with sauce."
    ]
  },
  {
    name: "Kartoffelsalat",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Germany",
    calories: 300,
    protein: 6,
    fat: 15,
    carbs: 40,
    image: "/assets/images/kart.jpg",
    description: "German-style potato salad with a tangy vinegar dressing.",
    ingredients: [
      "500g potatoes, boiled and sliced",
      "1 onion, chopped",
      "3 tbsp vinegar",
      "2 tbsp oil",
      "Salt, pepper, and fresh parsley"
    ],
    instructions: [
      "Boil and slice potatoes.",
      "Mix vinegar, oil, salt, and pepper for dressing.",
      "Combine potatoes and onion with dressing, garnish with parsley.",
      "Serve warm or cold."
    ]
  },
  {
    name: "Pretzel (Brezel)",
    diet: ["Vegetarian"],
    region: "Germany",
    calories: 250,
    protein: 8,
    fat: 2,
    carbs: 50,
    image: "/assets/images/pretzel.jpg",
    description: "Soft, chewy German pretzel, often sprinkled with coarse salt.",
    ingredients: [
      "500g flour",
      "1 tsp salt",
      "1 packet dry yeast",
      "300ml warm water",
      "Coarse salt for topping"
    ],
    instructions: [
      "Mix flour, yeast, salt, and water to form a dough.",
      "Knead and let rise for 1 hour.",
      "Shape into pretzels and boil briefly in water with baking soda.",
      "Bake at 220°C (430°F) for 12–15 minutes until golden.",
      "Sprinkle with coarse salt before serving."
    ]
  },
  {
    name: "Apfelstrudel",
    diet: ["Vegetarian"],
    region: "Germany",
    calories: 400,
    protein: 6,
    fat: 15,
    carbs: 60,
    image: "/assets/images/apf.jpg",
    description: "Traditional German dessert of rolled pastry filled with spiced apples.",
    ingredients: [
      "1 sheet puff pastry",
      "3 apples, peeled and sliced",
      "50g sugar",
      "1 tsp cinnamon",
      "2 tbsp raisins",
      "Butter for brushing"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Mix apples with sugar, cinnamon, and raisins.",
      "Roll pastry, fill with apple mixture, and seal edges.",
      "Brush with butter and bake 25–30 minutes until golden.",
      "Serve warm with cream or ice cream."
    ]
  },
  {
    name: "Rote Grütze",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Germany",
    calories: 200,
    protein: 2,
    fat: 1,
    carbs: 45,
    image: "/assets/images/rote.jpg",
    description: "Red berry compote dessert, often served with cream or vanilla sauce.",
    ingredients: [
      "200g strawberries",
      "200g raspberries",
      "100g red currants",
      "50g sugar",
      "1 tsp cornstarch"
    ],
    instructions: [
      "Combine berries and sugar in a pot and cook for 5–7 minutes.",
      "Mix cornstarch with a little water and stir into berries to thicken.",
      "Cool slightly and serve with cream or vanilla sauce."
    ]
  }
],

"Russia": [
  {
    name: "Borscht",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Russia",
    calories: 250,
    protein: 5,
    fat: 8,
    carbs: 35,
    image: "/assets/images/bors.jpg",
    description: "Traditional beet soup with vegetables, often served with sour cream.",
    ingredients: [
      "2 medium beets, grated",
      "1 carrot, chopped",
      "1 onion, chopped",
      "1 potato, diced",
      "4 cups vegetable broth",
      "2 tbsp tomato paste",
      "Salt and pepper",
      "Sour cream for serving"
    ],
    instructions: [
      "Sauté onion and carrot until soft.",
      "Add beets, potato, tomato paste, and broth. Simmer 30 minutes.",
      "Season with salt and pepper.",
      "Serve hot with a dollop of sour cream."
    ]
  },
  {
    name: "Pelmeni",
    diet: ["Non-Vegetarian"],
    region: "Russia",
    calories: 400,
    protein: 20,
    fat: 15,
    carbs: 50,
    image: "/assets/images/pel.jpg",
    description: "Russian dumplings filled with meat, boiled or fried.",
    ingredients: [
      "200g ground beef",
      "200g ground pork",
      "1 onion, finely chopped",
      "Salt and pepper",
      "Dumpling wrappers"
    ],
    instructions: [
      "Mix meat, onion, salt, and pepper for filling.",
      "Place filling in wrappers and seal edges.",
      "Boil in water until dumplings float, about 5–7 minutes.",
      "Serve with sour cream or butter."
    ]
  },
  {
    name: "Blini",
    diet: ["Vegetarian"],
    region: "Russia",
    calories: 200,
    protein: 6,
    fat: 5,
    carbs: 35,
    image: "/assets/images/blini.jpg",
    description: "Thin Russian pancakes, served with sweet or savory toppings.",
    ingredients: [
      "1 cup flour",
      "1 cup milk",
      "1 egg",
      "1 tbsp sugar",
      "1 tbsp butter",
      "Pinch of salt"
    ],
    instructions: [
      "Mix all ingredients to form a smooth batter.",
      "Heat a pan and pour a thin layer of batter.",
      "Cook until edges lift, flip and cook briefly on the other side.",
      "Serve with jam, honey, or sour cream."
    ]
  },
  {
    name: "Shchi",
    diet: ["Non-Vegetarian"],
    region: "Russia",
    calories: 220,
    protein: 10,
    fat: 8,
    carbs: 25,
    image: "/assets/images/shchi.jpg",
    description: "Russian cabbage soup with meat and vegetables.",
    ingredients: [
      "300g beef, diced",
      "1/2 head cabbage, shredded",
      "1 carrot, chopped",
      "1 onion, chopped",
      "4 cups beef broth",
      "Salt and pepper"
    ],
    instructions: [
      "Brown beef in a pot.",
      "Add onion, carrot, and cabbage. Sauté 5 minutes.",
      "Add broth and simmer 40 minutes until vegetables and meat are tender.",
      "Season and serve hot."
    ]
  },
  {
    name: "Pirozhki",
    diet: ["Non-Vegetarian"],
    region: "Russia",
    calories: 350,
    protein: 12,
    fat: 15,
    carbs: 40,
    image: "/assets/images/piro.jpg",
    description: "Small baked or fried buns stuffed with meat, vegetables, or sweet fillings.",
    ingredients: [
      "2 cups flour",
      "1/2 cup milk",
      "1 egg",
      "2 tbsp butter",
      "1 tsp sugar",
      "Filling: ground meat or cabbage"
    ],
    instructions: [
      "Prepare dough and let rise 1 hour.",
      "Divide dough and fill with desired filling.",
      "Seal and bake at 180°C (350°F) for 20–25 minutes or fry until golden.",
      "Serve warm."
    ]
  },
  {
    name: "Kholodets",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Russia",
    calories: 300,
    protein: 25,
    fat: 20,
    carbs: 2,
    image: "/assets/images/kolo.jpg",
    description: "Traditional Russian meat jelly served cold.",
    ingredients: [
      "1kg pork legs or beef shank",
      "1 onion",
      "2 carrots",
      "Salt and pepper",
      "Garlic"
    ],
    instructions: [
      "Boil meat with vegetables for several hours until tender.",
      "Remove meat and shred, strain broth.",
      "Combine shredded meat with broth in mold.",
      "Chill until set, serve cold with mustard or horseradish."
    ]
  }
],

"South Korea": [
  {
    name: "Bibimbap",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "South Korea",
    calories: 450,
    protein: 15,
    fat: 10,
    carbs: 70,
    image: "/assets/images/bibi.jpg",
    description: "Mixed rice bowl with vegetables, gochujang, and optional egg or meat.",
    ingredients: [
      "1 cup cooked rice",
      "1/2 cup spinach, blanched",
      "1/2 cup julienned carrots",
      "1/2 cup bean sprouts, blanched",
      "1 fried egg (optional)",
      "2 tbsp gochujang (Korean chili paste)"
    ],
    instructions: [
      "Arrange vegetables over rice in a bowl.",
      "Top with fried egg if using.",
      "Drizzle gochujang on top and mix before eating."
    ]
  },
  {
    name: "Kimchi",
    diet: ["Vegan", "Gluten-Free"],
    region: "South Korea",
    calories: 50,
    protein: 2,
    fat: 1,
    carbs: 10,
    image: "/assets/images/kimchi.jpg",
    description: "Spicy fermented cabbage, staple Korean side dish.",
    ingredients: [
      "1 napa cabbage",
      "1/4 cup salt",
      "2 tbsp Korean red chili flakes (gochugaru)",
      "2 cloves garlic, minced",
      "1 tsp ginger, minced",
      "2 green onions, chopped",
      "1 tsp sugar"
    ],
    instructions: [
      "Cut cabbage and sprinkle with salt. Let sit 2 hours, rinse.",
      "Mix chili flakes, garlic, ginger, green onions, and sugar.",
      "Rub mixture onto cabbage leaves.",
      "Pack tightly in a jar, ferment at room temperature 1–2 days, then refrigerate."
    ]
  },
  {
    name: "Japchae",
    diet: ["Vegetarian"],
    region: "South Korea",
    calories: 400,
    protein: 8,
    fat: 10,
    carbs: 70,
    image: "/assets/images/jap.jpg",
    description: "Stir-fried glass noodles with vegetables.",
    ingredients: [
      "100g sweet potato noodles",
      "1 carrot, julienned",
      "1/2 bell pepper, sliced",
      "1/2 onion, sliced",
      "2 cups spinach",
      "2 tbsp soy sauce",
      "1 tbsp sesame oil",
      "1 tsp sugar"
    ],
    instructions: [
      "Cook noodles according to package instructions.",
      "Stir-fry vegetables in sesame oil until tender.",
      "Add noodles, soy sauce, and sugar. Toss well and serve."
    ]
  },
  {
    name: "Tteokbokki",
    diet: ["Vegetarian"],
    region: "South Korea",
    calories: 350,
    protein: 5,
    fat: 5,
    carbs: 70,
    image: "/assets/images/tteo.jpg",
    description: "Spicy rice cake stir-fry popular street food.",
    ingredients: [
      "200g rice cakes (tteok)",
      "2 tbsp gochujang",
      "1 tbsp sugar",
      "1 cup water",
      "2 green onions, chopped",
      "1 boiled egg (optional)"
    ],
    instructions: [
      "Boil rice cakes in water for 3–5 minutes.",
      "Add gochujang and sugar, stir until sauce thickens.",
      "Add green onions and egg if using, cook 2 more minutes.",
      "Serve hot."
    ]
  },
  {
    name: "Samgyeopsal",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "South Korea",
    calories: 600,
    protein: 40,
    fat: 45,
    carbs: 10,
    image: "/assets/images/samg.jpg",
    description: "Grilled pork belly served with lettuce and sauces.",
    ingredients: [
      "300g pork belly slices",
      "Lettuce leaves",
      "Ssamjang (Korean dipping sauce)",
      "Garlic slices"
    ],
    instructions: [
      "Grill pork belly slices until crispy.",
      "Wrap meat in lettuce leaves with garlic and ssamjang.",
      "Eat as a wrap immediately."
    ]
  },
  {
    name: "Sundubu Jjigae",
    diet: ["Vegetarian optional"],
    region: "South Korea",
    calories: 400,
    protein: 20,
    fat: 20,
    carbs: 20,
    image: "/assets/images/jji.jpg",
    description: "Soft tofu stew with vegetables and optional seafood or meat.",
    ingredients: [
      "1 pack soft tofu",
      "1/2 zucchini, sliced",
      "1/2 onion, sliced",
      "1 cup vegetable broth",
      "1 tbsp gochugaru",
      "Optional: seafood or beef"
    ],
    instructions: [
      "Heat broth and add vegetables.",
      "Add tofu and optional protein, simmer 5–10 minutes.",
      "Season with gochugaru and serve hot."
    ]
  }
],

"Japan": [
  {
    name: "Sushi",
    diet: ["Pescatarian", "Gluten-Free (if tamari used)"],
    region: "Japan",
    calories: 300,
    protein: 12,
    fat: 5,
    carbs: 50,
    image: "/assets/images/sushi.jpg",
    description: "Vinegared rice with raw fish, vegetables, or egg, rolled or pressed.",
    ingredients: [
      "2 cups sushi rice",
      "2 1/2 cups water",
      "1/4 cup rice vinegar",
      "1 tbsp sugar",
      "1 tsp salt",
      "Nori sheets",
      "Sliced raw fish (salmon, tuna) or vegetables"
    ],
    instructions: [
      "Cook rice and mix with vinegar, sugar, and salt. Let cool.",
      "Place nori on bamboo mat, spread rice evenly.",
      "Add fish or veggies, roll tightly, slice, and serve."
    ]
  },
  {
    name: "Ramen",
    diet: ["Non-Vegetarian", "Vegetarian optional"],
    region: "Japan",
    calories: 550,
    protein: 25,
    fat: 18,
    carbs: 70,
    image: "/assets/images/ramen.jpg",
    description: "Wheat noodles served in flavorful broth with meat, egg, and vegetables.",
    ingredients: [
      "200g ramen noodles",
      "4 cups chicken or vegetable broth",
      "2 boiled eggs",
      "100g sliced pork or tofu",
      "1 cup chopped green onions",
      "Soy sauce and miso to taste"
    ],
    instructions: [
      "Boil noodles according to package instructions.",
      "Heat broth and season with soy sauce or miso.",
      "Add noodles, meat/tofu, eggs, and green onions to serve hot."
    ]
  },
  {
    name: "Tempura",
    diet: ["Vegetarian optional"],
    region: "Japan",
    calories: 400,
    protein: 8,
    fat: 20,
    carbs: 50,
    image: "/assets/images/tempura.jpg",
    description: "Battered and deep-fried seafood and vegetables.",
    ingredients: [
      "100g shrimp, peeled",
      "1 carrot, sliced",
      "1 sweet potato, sliced",
      "1 cup tempura flour",
      "1 cup cold water",
      "Vegetable oil for frying"
    ],
    instructions: [
      "Mix tempura flour and cold water to form batter.",
      "Heat oil to 180°C (350°F).",
      "Dip shrimp and vegetables in batter and fry until golden. Serve hot."
    ]
  },
  {
    name: "Okonomiyaki",
    diet: ["Vegetarian optional"],
    region: "Japan",
    calories: 450,
    protein: 12,
    fat: 20,
    carbs: 50,
    image: "/assets/images/okon.jpg",
    description: "Savory Japanese pancake with cabbage, eggs, and optional meat or seafood.",
    ingredients: [
      "1 cup flour",
      "2/3 cup water",
      "2 eggs",
      "2 cups shredded cabbage",
      "100g sliced pork or shrimp (optional)",
      "Okonomiyaki sauce and mayonnaise"
    ],
    instructions: [
      "Mix flour, water, eggs, and cabbage to form batter.",
      "Heat a pan, pour batter, add optional meat, cook both sides until golden.",
      "Top with sauce and mayonnaise, serve warm."
    ]
  },
  {
    name: "Miso Soup",
    diet: ["Vegan optional", "Gluten-Free"],
    region: "Japan",
    calories: 90,
    protein: 5,
    fat: 2,
    carbs: 12,
    image: "/assets/images/miso.jpg",
    description: "Traditional Japanese soup with miso paste, tofu, and seaweed.",
    ingredients: [
      "4 cups dashi or vegetable broth",
      "3 tbsp miso paste",
      "100g tofu, cubed",
      "2 tbsp wakame seaweed",
      "2 green onions, chopped"
    ],
    instructions: [
      "Heat broth without boiling.",
      "Dissolve miso paste in a little warm broth, then add back to pot.",
      "Add tofu and wakame, cook 2–3 minutes. Serve garnished with green onions."
    ]
  },
  {
    name: "Onigiri",
    diet: ["Vegetarian optional", "Gluten-Free"],
    region: "Japan",
    calories: 200,
    protein: 4,
    fat: 2,
    carbs: 40,
    image: "/assets/images/oni.jpg",
    description: "Rice balls filled with savory ingredients and wrapped in nori.",
    ingredients: [
      "2 cups cooked Japanese rice",
      "Salt to taste",
      "Filling: pickled plum, tuna, or cooked vegetables",
      "Nori sheets"
    ],
    instructions: [
      "Wet hands and shape rice into triangles or balls.",
      "Make a small indentation, place filling, and cover with more rice.",
      "Wrap with nori and sprinkle with salt. Serve immediately."
    ]
  }
],

"North Korea": [
  {
    name: "Naengmyeon",
    diet: ["Non-Vegetarian", "Gluten-Free (if buckwheat noodles)"],
    region: "North Korea",
    calories: 350,
    protein: 15,
    fat: 5,
    carbs: 60,
    image: "/assets/images/naen.jpg",
    description: "Cold buckwheat noodles in icy broth, often served with sliced beef and vegetables.",
    ingredients: [
      "200g buckwheat noodles",
      "2 cups beef broth, chilled",
      "50g sliced boiled beef",
      "1 boiled egg, halved",
      "Cucumber and pear slices",
      "1 tsp vinegar",
      "1 tsp mustard"
    ],
    instructions: [
      "Cook noodles according to package instructions, then rinse in cold water.",
      "Pour chilled broth over noodles in a bowl.",
      "Top with beef, egg, cucumber, and pear.",
      "Add vinegar and mustard before eating."
    ]
  },
  {
    name: "Kimchi Bokkeum",
    diet: ["Vegetarian optional"],
    region: "North Korea",
    calories: 250,
    protein: 5,
    fat: 10,
    carbs: 35,
    image: "/assets/images/bokk.jpg",
    description: "Stir-fried kimchi with optional pork or tofu.",
    ingredients: [
      "1 cup kimchi, chopped",
      "100g pork or tofu, diced (optional)",
      "1 tbsp sesame oil",
      "1 tsp sugar",
      "1 tsp soy sauce"
    ],
    instructions: [
      "Heat sesame oil in a pan.",
      "Add pork or tofu and cook until slightly browned.",
      "Add kimchi, sugar, and soy sauce. Stir-fry 3–5 minutes.",
      "Serve hot with rice."
    ]
  },
  {
    name: "Pyongyang-style Pibimbap",
    diet: ["Vegetarian optional"],
    region: "North Korea",
    calories: 400,
    protein: 12,
    fat: 10,
    carbs: 65,
    image: "/assets/images/pibimap.jpg",
    description: "North Korean variation of mixed rice with vegetables and cold sauce.",
    ingredients: [
      "1 cup cooked rice",
      "1/2 cup spinach, blanched",
      "1/2 cup bean sprouts, blanched",
      "1/2 cup cucumber, julienned",
      "1 fried egg (optional)",
      "2 tbsp mild chili paste or sauce"
    ],
    instructions: [
      "Arrange vegetables over rice in a bowl.",
      "Top with fried egg if using.",
      "Drizzle sauce on top and mix before eating."
    ]
  },
  {
    name: "Ddeokgalbi (Grilled Short Rib Patties)",
    diet: ["Non-Vegetarian"],
    region: "North Korea",
    calories: 500,
    protein: 35,
    fat: 30,
    carbs: 20,
    image: "/assets/images/patties.jpg",
    description: "Minced beef short ribs seasoned and grilled into patties.",
    ingredients: [
      "300g beef short ribs, minced",
      "1 tbsp soy sauce",
      "1 tsp sugar",
      "1 clove garlic, minced",
      "1 tsp sesame oil"
    ],
    instructions: [
      "Mix minced beef with soy sauce, sugar, garlic, and sesame oil.",
      "Form into small patties.",
      "Grill on medium heat until cooked through and slightly charred.",
      "Serve hot with lettuce or rice."
    ]
  },
  {
    name: "Kongguksu (Cold Soy Milk Noodles)",
    diet: ["Vegan", "Gluten-Free if rice noodles used"],
    region: "North Korea",
    calories: 300,
    protein: 12,
    fat: 8,
    carbs: 45,
    image: "/assets/images/cold.jpg",
    description: "Cold noodles served in chilled soy milk broth, a summer favorite.",
    ingredients: [
      "200g noodles (buckwheat or rice)",
      "2 cups soy milk, unsweetened",
      "1/2 tsp salt",
      "Cucumber slices for garnish",
      "1 boiled egg (optional)"
    ],
    instructions: [
      "Cook noodles, rinse in cold water, and drain.",
      "Mix soy milk with salt and chill.",
      "Pour soy milk over noodles, top with cucumber and egg if using.",
      "Serve immediately."
    ]
  },
  {
    name: "Haemul Jeon (Seafood Pancake)",
    diet: ["Non-Vegetarian"],
    region: "North Korea",
    calories: 350,
    protein: 15,
    fat: 12,
    carbs: 45,
    image: "/assets/images/kim.jpg",
    description: "Pan-fried seafood and vegetable pancake, often served as a side dish.",
    ingredients: [
      "100g mixed seafood (shrimp, squid)",
      "1/2 cup flour",
      "1/2 cup water",
      "1/4 cup chopped green onions",
      "Vegetable oil for frying"
    ],
    instructions: [
      "Mix flour, water, and green onions to form batter.",
      "Add seafood to batter.",
      "Heat oil in pan, pour batter, and cook until golden on both sides.",
      "Serve hot with dipping sauce."
    ]
  }
],

"Canada": [
  {
    name: "Poutine",
    diet: ["Vegetarian optional"],
    region: "Canada",
    calories: 700,
    protein: 20,
    fat: 45,
    carbs: 60,
    image: "/assets/images/poutine.jpg",
    description: "French fries topped with cheese curds and brown gravy, iconic Canadian comfort food.",
    ingredients: [
      "4 cups French fries",
      "1 cup cheese curds",
      "1 cup brown gravy"
    ],
    instructions: [
      "Cook French fries until golden and crispy.",
      "Place fries on a plate, sprinkle cheese curds on top.",
      "Pour hot brown gravy over fries and serve immediately."
    ]
  },
  {
    name: "Butter Tarts",
    diet: ["Vegetarian"],
    region: "Canada",
    calories: 250,
    protein: 2,
    fat: 12,
    carbs: 35,
    image: "/assets/images/buttertarts.jpg",
    description: "Sweet pastry tart with a rich, buttery filling, often with raisins or pecans.",
    ingredients: [
      "1 cup brown sugar",
      "1/2 cup butter, melted",
      "2 eggs",
      "1 tsp vanilla extract",
      "1/2 cup raisins or pecans (optional)",
      "12 tart shells"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Mix sugar, butter, eggs, and vanilla until smooth.",
      "Add raisins or pecans if using.",
      "Pour filling into tart shells and bake 20–25 minutes until set."
    ]
  },
  {
    name: "Nanaimo Bars",
    diet: ["Vegetarian"],
    region: "Canada",
    calories: 400,
    protein: 4,
    fat: 25,
    carbs: 45,
    image: "/assets/images/nanaimo.jpg",
    description: "No-bake layered dessert bar from British Columbia with chocolate, custard, and coconut layers.",
    ingredients: [
      "1/2 cup butter, melted",
      "1/4 cup sugar",
      "5 tbsp cocoa powder",
      "1 egg, beaten",
      "1 3/4 cups graham cracker crumbs",
      "1 cup custard powder",
      "2 cups chocolate chips"
    ],
    instructions: [
      "Mix butter, sugar, cocoa, egg, and graham crumbs for the base. Press into pan.",
      "Mix custard powder with butter and sugar for the middle layer, spread on base.",
      "Melt chocolate chips, pour over middle layer, chill until firm.",
      "Cut into squares and serve."
    ]
  },
  {
    name: "Tourtière",
    diet: ["Non-Vegetarian"],
    region: "Canada",
    calories: 500,
    protein: 25,
    fat: 30,
    carbs: 35,
    image: "/assets/images/toutiere.jpg",
    description: "Traditional French-Canadian meat pie, typically with minced pork or beef.",
    ingredients: [
      "2 cups cooked minced pork and beef",
      "1/2 cup onion, chopped",
      "1/2 tsp cinnamon",
      "1/2 tsp cloves",
      "1/2 tsp salt",
      "Pie crust"
    ],
    instructions: [
      "Preheat oven to 200°C (400°F).",
      "Cook meat with onions and spices until done.",
      "Place filling in pie crust, cover with top crust.",
      "Bake 30–35 minutes until golden brown. Serve hot."
    ]
  },
  {
    name: "Caesar Cocktail",
    diet: ["Vegetarian optional"],
    region: "Canada",
    calories: 150,
    protein: 1,
    fat: 0,
    carbs: 10,
    image: "/assets/images/caesar.jpg",
    description: "Classic Canadian cocktail made with Clamato juice, vodka, and spices.",
    ingredients: [
      "1 1/2 oz vodka",
      "3 oz Clamato juice",
      "Dash of hot sauce",
      "Dash of Worcestershire sauce",
      "Celery stick and lime wedge for garnish"
    ],
    instructions: [
      "Fill glass with ice.",
      "Add vodka, Clamato juice, hot sauce, and Worcestershire sauce.",
      "Stir well and garnish with celery and lime wedge."
    ]
  },
  {
    name: "Maple-Glazed Salmon",
    diet: ["Pescatarian", "Gluten-Free"],
    region: "Canada",
    calories: 350,
    protein: 30,
    fat: 18,
    carbs: 15,
    image: "/assets/images/salmon.jpg",
    description: "Salmon fillets glazed with sweet Canadian maple syrup and baked to perfection.",
    ingredients: [
      "2 salmon fillets",
      "2 tbsp maple syrup",
      "1 tbsp soy sauce (or tamari for gluten-free)",
      "1 tsp Dijon mustard",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Preheat oven to 200°C (400°F).",
      "Mix maple syrup, soy sauce, and mustard for glaze.",
      "Brush salmon with glaze, season with salt and pepper.",
      "Bake 12–15 minutes until cooked through. Serve hot."
    ]
  }
],

"Singapore": [
  {
    name: "Hainanese Chicken Rice",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Singapore",
    calories: 450,
    protein: 30,
    fat: 15,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1617196070064-8c918b5fa5f3?auto=format&fit=crop&w=800&q=80",
    description: "Poached chicken served with fragrant rice, chili sauce, and ginger paste.",
    ingredients: [
      "1 whole chicken or 4 chicken breasts",
      "2 cups jasmine rice",
      "3 cloves garlic, minced",
      "1 thumb ginger, minced",
      "2 tbsp sesame oil",
      "Chili sauce and soy sauce for serving"
    ],
    instructions: [
      "Poach chicken in water with ginger and garlic until cooked, then cool.",
      "Cook rice in chicken broth with garlic and ginger.",
      "Slice chicken, drizzle with sesame oil, serve with rice and sauces."
    ]
  },
  {
    name: "Laksa",
    diet: ["Non-Vegetarian", "Vegetarian optional with tofu"],
    region: "Singapore",
    calories: 550,
    protein: 25,
    fat: 28,
    carbs: 55,
    image: "https://images.unsplash.com/photo-1617196080065-9c918b5fa5f4?auto=format&fit=crop&w=800&q=80",
    description: "Spicy coconut noodle soup with prawns, chicken, or tofu.",
    ingredients: [
      "200g rice noodles",
      "200g prawns or tofu",
      "1 can coconut milk",
      "2 tbsp laksa paste",
      "1 cup vegetable or chicken broth",
      "Bean sprouts and coriander for garnish"
    ],
    instructions: [
      "Cook noodles according to package instructions.",
      "Heat broth and coconut milk, add laksa paste.",
      "Add prawns or tofu, simmer 3–5 minutes.",
      "Serve noodles in bowls, pour soup over, garnish with bean sprouts and coriander."
    ]
  },
  {
    name: "Chilli Crab",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Singapore",
    calories: 600,
    protein: 35,
    fat: 30,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1617196090066-0c918b5fa5f5?auto=format&fit=crop&w=800&q=80",
    description: "Fresh crab cooked in a spicy, sweet, and savory tomato-chili sauce.",
    ingredients: [
      "1 whole crab, cleaned",
      "2 tbsp tomato paste",
      "2 tbsp chili sauce",
      "2 cloves garlic, minced",
      "1 thumb ginger, minced",
      "1 tsp sugar",
      "1 egg, beaten"
    ],
    instructions: [
      "Stir-fry garlic and ginger in oil.",
      "Add tomato paste, chili sauce, and sugar to make sauce.",
      "Add crab, cook until shell turns red.",
      "Slowly stir in beaten egg to thicken sauce. Serve hot."
    ]
  },
  {
    name: "Char Kway Teow",
    diet: ["Non-Vegetarian", "Vegetarian optional"],
    region: "Singapore",
    calories: 500,
    protein: 20,
    fat: 22,
    carbs: 60,
    image: "https://images.unsplash.com/photo-1617196100067-1c918b5fa5f6?auto=format&fit=crop&w=800&q=80",
    description: "Stir-fried flat rice noodles with prawns, Chinese sausage, eggs, and bean sprouts.",
    ingredients: [
      "200g flat rice noodles",
      "100g prawns or tofu",
      "2 eggs",
      "50g Chinese sausage (optional)",
      "2 cups bean sprouts",
      "2 tbsp soy sauce",
      "1 tbsp chili paste"
    ],
    instructions: [
      "Heat wok, stir-fry prawns or tofu and sausage.",
      "Add eggs and scramble.",
      "Add noodles, soy sauce, and chili paste, stir well.",
      "Toss in bean sprouts and cook briefly. Serve hot."
    ]
  },
  {
    name: "Kaya Toast",
    diet: ["Vegetarian"],
    region: "Singapore",
    calories: 300,
    protein: 6,
    fat: 15,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1617196110068-2c918b5fa5f7?auto=format&fit=crop&w=800&q=80",
    description: "Traditional breakfast snack with kaya jam and butter, served with soft-boiled eggs.",
    ingredients: [
      "2 slices white bread",
      "2 tbsp kaya (coconut jam)",
      "1 tbsp butter",
      "2 soft-boiled eggs",
      "Soy sauce and white pepper for eggs"
    ],
    instructions: [
      "Toast bread slices.",
      "Spread butter and kaya on warm toast.",
      "Serve with soft-boiled eggs seasoned with soy sauce and pepper."
    ]
  },
  {
    name: "Hokkien Mee",
    diet: ["Non-Vegetarian", "Vegetarian optional with tofu"],
    region: "Singapore",
    calories: 500,
    protein: 20,
    fat: 20,
    carbs: 60,
    image: "https://images.unsplash.com/photo-1617196120069-3c918b5fa5f8?auto=format&fit=crop&w=800&q=80",
    description: "Stir-fried yellow noodles and rice noodles with prawns, squid, and a rich seafood broth.",
    ingredients: [
      "150g yellow noodles",
      "150g rice noodles",
      "100g prawns",
      "100g squid, sliced",
      "2 cloves garlic, minced",
      "1/2 cup seafood stock",
      "Soy sauce to taste"
    ],
    instructions: [
      "Stir-fry garlic, prawns, and squid until cooked.",
      "Add noodles and seafood stock, toss well.",
      "Season with soy sauce and stir-fry 2–3 minutes. Serve hot."
    ]
  }
],

"Iran": [
  {
    name: "Chelo Kebab",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Iran",
    calories: 600,
    protein: 35,
    fat: 35,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1617196130069-4c918b5fa5f9?auto=format&fit=crop&w=800&q=80",
    description: "Grilled skewered meat served with saffron basmati rice, butter, and grilled tomatoes.",
    ingredients: [
      "300g lamb or beef, cubed",
      "1 onion, grated",
      "1 tsp saffron threads",
      "2 cups basmati rice",
      "2 tbsp butter",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Marinate meat with onion, salt, and pepper for 2–3 hours.",
      "Skewer meat and grill until cooked through.",
      "Cook rice with saffron, fluff with butter, and serve with grilled meat and tomatoes."
    ]
  },
  {
    name: "Ghormeh Sabzi",
    diet: ["Non-Vegetarian", "Vegetarian optional with beans"],
    region: "Iran",
    calories: 450,
    protein: 20,
    fat: 20,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1617196140069-5c918b5fa5fa?auto=format&fit=crop&w=800&q=80",
    description: "Herb stew with kidney beans, lamb, and dried limes, served with rice.",
    ingredients: [
      "200g lamb chunks",
      "1 cup kidney beans, soaked",
      "2 cups fresh parsley, cilantro, and fenugreek mix",
      "1 onion, chopped",
      "2 dried limes",
      "2 tbsp vegetable oil",
      "Salt and pepper"
    ],
    instructions: [
      "Sauté onions and lamb until browned.",
      "Add beans, herbs, dried limes, and water. Simmer 1–2 hours.",
      "Season with salt and pepper, serve hot with rice."
    ]
  },
  {
    name: "Fesenjan",
    diet: ["Non-Vegetarian", "Vegetarian optional with mushrooms"],
    region: "Iran",
    calories: 500,
    protein: 25,
    fat: 30,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1617196150069-6c918b5fa5fb?auto=format&fit=crop&w=800&q=80",
    description: "Persian stew with chicken, ground walnuts, and pomegranate molasses.",
    ingredients: [
      "300g chicken pieces",
      "1 cup ground walnuts",
      "1/2 cup pomegranate molasses",
      "1 onion, chopped",
      "2 tbsp vegetable oil",
      "Salt and pepper"
    ],
    instructions: [
      "Sauté onions in oil until golden, add chicken and brown slightly.",
      "Add ground walnuts and pomegranate molasses, simmer 45–60 minutes.",
      "Season with salt and pepper, serve with rice."
    ]
  },
  {
    name: "Tahchin",
    diet: ["Non-Vegetarian", "Vegetarian optional with spinach or eggplant"],
    region: "Iran",
    calories: 550,
    protein: 25,
    fat: 25,
    carbs: 55,
    image: "https://images.unsplash.com/photo-1617196160069-7c918b5fa5fc?auto=format&fit=crop&w=800&q=80",
    description: "Baked saffron rice cake layered with yogurt, eggs, and chicken or vegetables.",
    ingredients: [
      "2 cups basmati rice",
      "2 eggs",
      "1 cup yogurt",
      "1/2 tsp saffron dissolved in 2 tbsp water",
      "200g cooked chicken or vegetables",
      "2 tbsp butter",
      "Salt to taste"
    ],
    instructions: [
      "Mix rice, yogurt, eggs, saffron, and salt.",
      "Layer mixture in a greased baking dish with chicken or vegetables.",
      "Bake 45–60 minutes until golden and crispy on top. Serve warm."
    ]
  },
  {
    name: "Khoresht-e Bademjan",
    diet: ["Non-Vegetarian", "Vegetarian optional with mushrooms"],
    region: "Iran",
    calories: 400,
    protein: 20,
    fat: 18,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1617196170069-8c918b5fa5fd?auto=format&fit=crop&w=800&q=80",
    description: "Eggplant stew with lamb or beef in tomato-based sauce, served with rice.",
    ingredients: [
      "200g lamb or beef cubes",
      "2 medium eggplants, sliced",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "2 tbsp tomato paste",
      "2 tbsp vegetable oil",
      "Salt and pepper"
    ],
    instructions: [
      "Sauté onions and meat until browned.",
      "Add eggplants, tomatoes, tomato paste, and water. Simmer 45 minutes.",
      "Season with salt and pepper. Serve with steamed rice."
    ]
  },
  {
    name: "Zereshk Polo",
    diet: ["Non-Vegetarian", "Vegetarian optional with mushrooms or tofu"],
    region: "Iran",
    calories: 450,
    protein: 20,
    fat: 15,
    carbs: 60,
    image: "https://images.unsplash.com/photo-1617196180069-9c918b5fa5fe?auto=format&fit=crop&w=800&q=80",
    description: "Saffron rice with barberries, often served with chicken.",
    ingredients: [
      "2 cups basmati rice",
      "1/2 cup dried barberries",
      "1/2 tsp saffron dissolved in 2 tbsp water",
      "200g cooked chicken",
      "2 tbsp butter",
      "Sugar and salt to taste"
    ],
    instructions: [
      "Cook rice with saffron and butter.",
      "Sauté barberries with a little sugar and butter.",
      "Top rice with barberries and serve with chicken."
    ]
  }
],

"Ireland": [
  {
    name: "Irish Stew",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Ireland",
    calories: 500,
    protein: 30,
    fat: 20,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1617196190069-0c918b5fa5ff?auto=format&fit=crop&w=800&q=80",
    description: "Hearty stew made with lamb or beef, potatoes, carrots, and onions.",
    ingredients: [
      "500g lamb or beef, cubed",
      "4 potatoes, peeled and chopped",
      "2 carrots, sliced",
      "1 onion, chopped",
      "2 cups beef or lamb stock",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Sear meat in a pot until browned.",
      "Add vegetables and stock, bring to a boil.",
      "Simmer 1–2 hours until meat and vegetables are tender.",
      "Season with salt and pepper and serve hot."
    ]
  },
  {
    name: "Boxty",
    diet: ["Vegetarian optional"],
    region: "Ireland",
    calories: 300,
    protein: 5,
    fat: 8,
    carbs: 55,
    image: "https://images.unsplash.com/photo-1617196200069-1c918b5fa600?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Irish potato pancake made from grated and mashed potatoes.",
    ingredients: [
      "2 cups grated potatoes",
      "1 cup mashed potatoes",
      "1/2 cup flour",
      "1 egg",
      "Salt and pepper to taste",
      "Butter or oil for frying"
    ],
    instructions: [
      "Mix grated and mashed potatoes with flour, egg, salt, and pepper.",
      "Heat butter or oil in a pan, drop spoonfuls of mixture and flatten.",
      "Fry until golden brown on both sides. Serve warm."
    ]
  },
  {
    name: "Colcannon",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Ireland",
    calories: 350,
    protein: 6,
    fat: 12,
    carbs: 55,
    image: "https://images.unsplash.com/photo-1617196210069-2c918b5fa601?auto=format&fit=crop&w=800&q=80",
    description: "Mashed potatoes mixed with cabbage or kale, butter, and cream.",
    ingredients: [
      "4 cups mashed potatoes",
      "2 cups chopped cabbage or kale",
      "1/2 cup milk or cream",
      "2 tbsp butter",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Cook cabbage or kale until tender.",
      "Mix with mashed potatoes, milk, and butter.",
      "Season with salt and pepper and serve hot."
    ]
  },
  {
    name: "Irish Soda Bread",
    diet: ["Vegetarian"],
    region: "Ireland",
    calories: 250,
    protein: 6,
    fat: 4,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1617196220069-3c918b5fa602?auto=format&fit=crop&w=800&q=80",
    description: "Quick bread made with baking soda instead of yeast, often served with butter or jam.",
    ingredients: [
      "4 cups all-purpose flour",
      "1 tsp baking soda",
      "1 tsp salt",
      "1 3/4 cups buttermilk"
    ],
    instructions: [
      "Preheat oven to 200°C (400°F).",
      "Mix flour, baking soda, and salt.",
      "Add buttermilk gradually and form a dough.",
      "Shape into a round loaf, place on baking sheet, and bake 35–40 minutes until golden."
    ]
  },
  {
    name: "Coddle",
    diet: ["Non-Vegetarian"],
    region: "Ireland",
    calories: 450,
    protein: 25,
    fat: 20,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1617196230069-4c918b5fa603?auto=format&fit=crop&w=800&q=80",
    description: "Comforting stew of sausages, bacon, potatoes, and onions slow-cooked in broth.",
    ingredients: [
      "200g sausages, sliced",
      "100g bacon, chopped",
      "4 potatoes, sliced",
      "1 onion, sliced",
      "2 cups chicken or vegetable broth",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Layer potatoes, onions, sausages, and bacon in a pot.",
      "Pour over broth, season with salt and pepper.",
      "Simmer gently 1–1.5 hours until potatoes are tender. Serve hot."
    ]
  },
  {
    name: "Shepherd's Pie",
    diet: ["Non-Vegetarian"],
    region: "Ireland",
    calories: 550,
    protein: 30,
    fat: 25,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1617196240069-5c918b5fa604?auto=format&fit=crop&w=800&q=80",
    description: "Savory pie with minced lamb, vegetables, and mashed potato topping.",
    ingredients: [
      "400g minced lamb",
      "1 onion, chopped",
      "2 carrots, diced",
      "1 cup peas",
      "2 cups mashed potatoes",
      "2 tbsp butter",
      "Salt and pepper"
    ],
    instructions: [
      "Sauté lamb with onions, carrots, and peas until cooked.",
      "Transfer to baking dish, spread mashed potatoes on top.",
      "Dot with butter and bake at 200°C (400°F) for 20–25 minutes until golden."
    ]
  }
],

"Finland": [
  {
    name: "Karjalanpiirakka (Karelian Pie)",
    diet: ["Vegetarian optional"],
    region: "Finland",
    calories: 200,
    protein: 5,
    fat: 8,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1617196250069-6c918b5fa605?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Finnish pastry with rye crust and rice or potato filling.",
    ingredients: [
      "1 cup rye flour",
      "1/2 cup all-purpose flour",
      "1/2 tsp salt",
      "1/2 cup water",
      "1 cup cooked rice or mashed potatoes",
      "2 tbsp butter"
    ],
    instructions: [
      "Mix rye flour, all-purpose flour, salt, and water to form dough.",
      "Roll dough into thin ovals, place filling in the center, fold edges slightly.",
      "Bake at 225°C (435°F) for 15–20 minutes.",
      "Brush with butter while warm."
    ]
  },
  {
    name: "Lohikeitto (Finnish Salmon Soup)",
    diet: ["Pescatarian", "Gluten-Free"],
    region: "Finland",
    calories: 400,
    protein: 25,
    fat: 20,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1617196260069-7c918b5fa606?auto=format&fit=crop&w=800&q=80",
    description: "Creamy soup with salmon, potatoes, leeks, and dill.",
    ingredients: [
      "200g salmon fillet, cut into cubes",
      "3 potatoes, diced",
      "1 leek, sliced",
      "1 cup cream",
      "2 cups fish or vegetable broth",
      "Fresh dill, chopped",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Boil potatoes and leeks in broth until tender.",
      "Add salmon and cook 5–7 minutes until just done.",
      "Stir in cream, season with salt, pepper, and dill.",
      "Serve hot."
    ]
  },
  {
    name: "Poronkäristys (Sautéed Reindeer)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Finland",
    calories: 500,
    protein: 40,
    fat: 25,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1617196270069-8c918b5fa607?auto=format&fit=crop&w=800&q=80",
    description: "Thinly sliced reindeer meat sautéed with butter and onions, typically served with mashed potatoes and lingonberry sauce.",
    ingredients: [
      "300g reindeer or beef, thinly sliced",
      "1 onion, sliced",
      "2 tbsp butter",
      "1/2 cup beef or game stock",
      "Salt and pepper",
      "Lingonberry sauce for serving"
    ],
    instructions: [
      "Melt butter in a pan, sauté onions until soft.",
      "Add reindeer slices and cook quickly over high heat.",
      "Pour in stock, simmer a few minutes until meat is tender.",
      "Season with salt and pepper and serve with mashed potatoes and lingonberry sauce."
    ]
  },
  {
    name: "Ruisleipä (Finnish Rye Bread)",
    diet: ["Vegetarian", "Gluten-Free optional with buckwheat mix"],
    region: "Finland",
    calories: 250,
    protein: 6,
    fat: 3,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1617196280069-9c918b5fa608?auto=format&fit=crop&w=800&q=80",
    description: "Dense, dark rye bread, a staple in Finnish households.",
    ingredients: [
      "3 cups rye flour",
      "1 cup all-purpose flour",
      "1 tsp salt",
      "1 tbsp molasses or honey",
      "2 tsp dry yeast",
      "1 1/4 cups warm water"
    ],
    instructions: [
      "Mix flour, yeast, salt, and molasses. Add water gradually to form dough.",
      "Knead until smooth, let rise 1 hour.",
      "Shape into loaf, place in greased pan, let rise 30 minutes.",
      "Bake at 200°C (400°F) for 35–40 minutes."
    ]
  },
  {
    name: "Leipäjuusto (Finnish Squeaky Cheese)",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Finland",
    calories: 300,
    protein: 20,
    fat: 20,
    carbs: 5,
    image: "https://images.unsplash.com/photo-1617196290069-0c918b5fa609?auto=format&fit=crop&w=800&q=80",
    description: "Mild, fresh cheese traditionally served warm with cloudberry jam.",
    ingredients: [
      "200g fresh Finnish cheese or paneer",
      "Cloudberry jam for serving"
    ],
    instructions: [
      "Slice cheese into pieces.",
      "Lightly grill or warm in pan until soft and slightly golden.",
      "Serve with cloudberry jam."
    ]
  },
  {
    name: "Mustikkapiirakka (Finnish Blueberry Pie)",
    diet: ["Vegetarian"],
    region: "Finland",
    calories: 350,
    protein: 5,
    fat: 15,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1617196300069-1c918b5fa60a?auto=format&fit=crop&w=800&q=80",
    description: "Sweet pie made with fresh or wild blueberries and buttery crust.",
    ingredients: [
      "2 cups all-purpose flour",
      "1/2 cup sugar",
      "1/2 cup butter, cold",
      "2 cups fresh blueberries",
      "1 egg for brushing",
      "1 tbsp sugar for topping"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Mix flour, sugar, and butter to form crumbly dough.",
      "Press dough into a pie pan, add blueberries.",
      "Top with remaining dough pieces, brush with egg, sprinkle sugar.",
      "Bake 30–35 minutes until golden. Serve warm or cold."
    ]
  }
],

"South Africa": [
  {
    name: "Bobotie",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "South Africa",
    calories: 450,
    protein: 25,
    fat: 20,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1617196310069-2c918b5fa60b?auto=format&fit=crop&w=800&q=80",
    description: "Spiced minced meat baked with an egg-based topping, a traditional Cape Malay dish.",
    ingredients: [
      "500g minced beef or lamb",
      "1 onion, chopped",
      "2 slices bread, soaked in milk",
      "1 tbsp curry powder",
      "2 eggs",
      "1/2 cup milk",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Sauté onion and minced meat until browned, add curry powder and bread mixture.",
      "Place mixture in a baking dish.",
      "Beat eggs with milk and pour over meat.",
      "Bake at 180°C (350°F) for 30–40 minutes until golden. Serve hot."
    ]
  },
  {
    name: "Bunny Chow",
    diet: ["Non-Vegetarian or Vegetarian"],
    region: "South Africa",
    calories: 600,
    protein: 30,
    fat: 25,
    carbs: 60,
    image: "https://images.unsplash.com/photo-1617196320069-3c918b5fa60c?auto=format&fit=crop&w=800&q=80",
    description: "Hollowed-out bread filled with spicy curry, a Durban street food specialty.",
    ingredients: [
      "1 loaf white bread",
      "300g chicken, lamb, or vegetables",
      "2 tbsp curry powder",
      "1 onion, chopped",
      "1 can diced tomatoes",
      "2 cloves garlic, minced",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Cook meat or vegetables with onion, garlic, tomatoes, and curry powder to make curry.",
      "Hollow out bread loaf, leaving a thick shell.",
      "Fill hollowed bread with curry and serve immediately."
    ]
  },
  {
    name: "Braai (Grilled Meat)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "South Africa",
    calories: 500,
    protein: 40,
    fat: 30,
    carbs: 10,
    image: "https://images.unsplash.com/photo-1617196330069-4c918b5fa60d?auto=format&fit=crop&w=800&q=80",
    description: "South African barbecue tradition, featuring grilled meats over an open flame.",
    ingredients: [
      "300g beef, lamb, or chicken",
      "2 tbsp olive oil",
      "Salt and pepper",
      "Optional marinade: garlic, paprika, lemon juice"
    ],
    instructions: [
      "Marinate meat with oil, salt, pepper, and optional spices for 1–2 hours.",
      "Grill over hot coals or grill pan until cooked to preference.",
      "Serve hot with sides like salads or bread."
    ]
  },
  {
    name: "Malva Pudding",
    diet: ["Vegetarian"],
    region: "South Africa",
    calories: 400,
    protein: 5,
    fat: 20,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1617196340069-5c918b5fa60e?auto=format&fit=crop&w=800&q=80",
    description: "Sweet, spongy dessert pudding made with apricot jam and served with cream or custard.",
    ingredients: [
      "1 cup sugar",
      "1 cup flour",
      "1 egg",
      "2 tbsp apricot jam",
      "1 tsp baking soda",
      "1/2 cup milk",
      "1/4 cup butter"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Mix sugar, flour, egg, jam, baking soda, milk, and melted butter.",
      "Pour batter into greased dish and bake 30–35 minutes.",
      "Serve warm with cream or custard."
    ]
  },
  {
    name: "Koeksisters",
    diet: ["Vegetarian"],
    region: "South Africa",
    calories: 250,
    protein: 3,
    fat: 10,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1617196350069-6c918b5fa60f?auto=format&fit=crop&w=800&q=80",
    description: "Fried, braided dough coated in sweet syrup, a traditional Afrikaner treat.",
    ingredients: [
      "2 cups flour",
      "1 tsp baking powder",
      "1/2 cup butter",
      "1/2 cup milk",
      "1 egg",
      "1 cup sugar syrup (water + sugar + lemon juice boiled)"
    ],
    instructions: [
      "Mix flour, baking powder, butter, milk, and egg to form dough.",
      "Roll into strips, braid, and fry until golden.",
      "Dip fried koeksisters in sugar syrup and let cool."
    ]
  },
  {
    name: "Biltong",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "South Africa",
    calories: 200,
    protein: 30,
    fat: 8,
    carbs: 5,
    image: "https://images.unsplash.com/photo-1617196360069-7c918b5fa610?auto=format&fit=crop&w=800&q=80",
    description: "Air-dried, cured meat snack similar to jerky, a popular South African treat.",
    ingredients: [
      "500g beef or game meat",
      "2 tbsp vinegar",
      "2 tbsp salt",
      "1 tbsp sugar",
      "1 tsp coriander",
      "1 tsp black pepper"
    ],
    instructions: [
      "Slice meat into thin strips.",
      "Marinate with vinegar, salt, sugar, coriander, and pepper for 12–24 hours.",
      "Hang in a cool, dry place for 4–7 days until dried to preference.",
      "Slice and serve as snack."
    ]
  }
],

"Libya": [
  {
    name: "Bazeen",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Libya",
    calories: 500,
    protein: 25,
    fat: 20,
    carbs: 55,
    image: "https://images.unsplash.com/photo-1627196370069-8c918b5fa611?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Libyan dish made from barley flour dough served with meat and tomato sauce.",
    ingredients: [
      "2 cups barley flour",
      "3 cups water",
      "300g lamb or beef chunks",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "2 tbsp vegetable oil",
      "Salt and spices to taste (cumin, paprika)"
    ],
    instructions: [
      "Boil water and gradually stir in barley flour to form a thick dough.",
      "Shape dough into a mound and serve with meat stew on top.",
      "Cook meat with onion, tomatoes, oil, and spices until tender."
    ]
  },
  {
    name: "Shorba (Libyan Soup)",
    diet: ["Non-Vegetarian or Vegetarian"],
    region: "Libya",
    calories: 250,
    protein: 10,
    fat: 10,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1627196380069-9c918b5fa612?auto=format&fit=crop&w=800&q=80",
    description: "Hearty soup with vegetables, chickpeas, and optional meat, flavored with traditional Libyan spices.",
    ingredients: [
      "1 cup chickpeas, soaked",
      "200g lamb or beef (optional)",
      "1 onion, chopped",
      "2 carrots, diced",
      "2 tbsp tomato paste",
      "2 liters water",
      "Spices: cumin, coriander, paprika, salt"
    ],
    instructions: [
      "Cook chickpeas and meat in water until tender.",
      "Add onion, carrots, tomato paste, and spices.",
      "Simmer 30 minutes, adjust seasoning, serve hot."
    ]
  },
  {
    name: "Couscous Libyan Style",
    diet: ["Non-Vegetarian or Vegetarian"],
    region: "Libya",
    calories: 450,
    protein: 20,
    fat: 15,
    carbs: 60,
    image: "https://images.unsplash.com/photo-1627196390069-0c918b5fa613?auto=format&fit=crop&w=800&q=80",
    description: "Steamed semolina grains served with a rich vegetable and meat stew.",
    ingredients: [
      "2 cups couscous",
      "200g lamb or chicken (optional)",
      "1 onion, chopped",
      "2 zucchini, diced",
      "2 carrots, diced",
      "2 tbsp tomato paste",
      "2 tbsp olive oil",
      "Spices: cumin, paprika, cinnamon"
    ],
    instructions: [
      "Cook meat and vegetables with spices and tomato paste to make stew.",
      "Steam couscous until fluffy.",
      "Serve stew over couscous."
    ]
  },
  {
    name: "Libyan Brik",
    diet: ["Non-Vegetarian or Vegetarian"],
    region: "Libya",
    calories: 300,
    protein: 10,
    fat: 15,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1627196400069-1c918b5fa614?auto=format&fit=crop&w=800&q=80",
    description: "Fried pastry filled with egg, tuna, or meat, popular as a snack or appetizer.",
    ingredients: [
      "4 sheets filo pastry",
      "2 eggs",
      "100g canned tuna or minced meat",
      "1 tbsp chopped parsley",
      "Salt and pepper",
      "Oil for frying"
    ],
    instructions: [
      "Place filling (egg, tuna/meat, parsley, seasoning) on filo sheet, fold into triangle.",
      "Heat oil in pan and fry brik until golden brown on both sides.",
      "Serve immediately."
    ]
  },
  {
    name: "Mbattan (Stuffed Dates)",
    diet: ["Vegetarian"],
    region: "Libya",
    calories: 150,
    protein: 2,
    fat: 5,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1627196410069-2c918b5fa615?auto=format&fit=crop&w=800&q=80",
    description: "Sweet Libyan dessert of dates stuffed with almonds or walnuts.",
    ingredients: [
      "12 large dates, pitted",
      "12 almonds or walnuts",
      "1 tsp honey (optional)"
    ],
    instructions: [
      "Insert almond or walnut into each date.",
      "Drizzle with honey if desired.",
      "Serve as sweet snack or dessert."
    ]
  },
  {
    name: "Makroud",
    diet: ["Vegetarian"],
    region: "Libya",
    calories: 250,
    protein: 4,
    fat: 10,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1627196420069-3c918b5fa616?auto=format&fit=crop&w=800&q=80",
    description: "Semolina pastry filled with dates or nuts and soaked in honey or syrup.",
    ingredients: [
      "2 cups semolina",
      "1/2 cup butter, melted",
      "1/2 cup chopped dates or nuts",
      "1/4 cup honey or sugar syrup"
    ],
    instructions: [
      "Mix semolina and butter to form dough.",
      "Fill with dates or nuts, shape into diamond shapes.",
      "Bake at 180°C (350°F) for 20–25 minutes.",
      "Soak in honey or syrup before serving."
    ]
  }
],

"Lebanon": [
  {
    name: "Tabbouleh",
    diet: ["Vegan", "Gluten-Free"],
    region: "Lebanon",
    calories: 150,
    protein: 4,
    fat: 5,
    carbs: 20,
    image: "https://images.unsplash.com/photo-1601050690176-cf5b77f0a5a2?auto=format&fit=crop&w=800&q=80",
    description: "Fresh salad made with parsley, tomatoes, bulgur, mint, and lemon juice.",
    ingredients: [
      "1 cup finely chopped parsley",
      "1/4 cup bulgur wheat",
      "2 tomatoes, diced",
      "2 tbsp chopped mint",
      "2 tbsp lemon juice",
      "2 tbsp olive oil",
      "Salt to taste"
    ],
    instructions: [
      "Soak bulgur in water for 10 minutes, then drain.",
      "Mix parsley, tomatoes, mint, and bulgur in a bowl.",
      "Add lemon juice, olive oil, and salt, toss well.",
      "Serve chilled."
    ]
  },
  {
    name: "Hummus",
    diet: ["Vegan", "Gluten-Free"],
    region: "Lebanon",
    calories: 200,
    protein: 6,
    fat: 10,
    carbs: 20,
    image: "https://images.unsplash.com/photo-1601050700176-df5b77f0a5a3?auto=format&fit=crop&w=800&q=80",
    description: "Creamy dip made from blended chickpeas, tahini, lemon, and garlic.",
    ingredients: [
      "1 cup cooked chickpeas",
      "2 tbsp tahini",
      "2 cloves garlic",
      "2 tbsp lemon juice",
      "2 tbsp olive oil",
      "Salt to taste",
      "Water as needed"
    ],
    instructions: [
      "Blend chickpeas, tahini, garlic, and lemon juice until smooth.",
      "Add water gradually to reach desired consistency.",
      "Season with salt and drizzle olive oil on top before serving."
    ]
  },
  {
    name: "Kibbeh",
    diet: ["Non-Vegetarian"],
    region: "Lebanon",
    calories: 350,
    protein: 20,
    fat: 20,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601050710176-ef5b77f0a5a4?auto=format&fit=crop&w=800&q=80",
    description: "Cracked wheat and minced meat croquettes, often baked or fried.",
    ingredients: [
      "1 cup bulgur wheat",
      "300g minced lamb or beef",
      "1 onion, finely chopped",
      "1 tsp allspice",
      "Salt and pepper to taste",
      "Oil for frying"
    ],
    instructions: [
      "Soak bulgur in water for 10 minutes, then drain.",
      "Mix bulgur with half of the meat and seasonings to form dough.",
      "Shape dough around filling of remaining meat and onion mixture.",
      "Fry or bake until golden brown. Serve warm."
    ]
  },
  {
    name: "Fattoush",
    diet: ["Vegan"],
    region: "Lebanon",
    calories: 180,
    protein: 4,
    fat: 8,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601050720176-0f5b77f0a5a5?auto=format&fit=crop&w=800&q=80",
    description: "Refreshing salad with mixed greens, tomatoes, cucumbers, radishes, and toasted pita bread.",
    ingredients: [
      "2 cups mixed lettuce",
      "1 cucumber, diced",
      "2 tomatoes, diced",
      "2 radishes, sliced",
      "1/2 cup toasted pita bread pieces",
      "2 tbsp lemon juice",
      "2 tbsp olive oil",
      "Salt and sumac to taste"
    ],
    instructions: [
      "Mix vegetables and lettuce in a bowl.",
      "Add toasted pita bread pieces.",
      "Drizzle with lemon juice and olive oil, season with salt and sumac.",
      "Toss gently and serve immediately."
    ]
  },
  {
    name: "Shawarma (Chicken)",
    diet: ["Non-Vegetarian"],
    region: "Lebanon",
    calories: 500,
    protein: 30,
    fat: 20,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1601050730176-1f5b77f0a5a6?auto=format&fit=crop&w=800&q=80",
    description: "Spiced marinated chicken, roasted and served in pita with garlic sauce and vegetables.",
    ingredients: [
      "300g chicken breast, thinly sliced",
      "2 tbsp olive oil",
      "1 tsp paprika",
      "1 tsp cumin",
      "1 garlic clove, minced",
      "Salt and pepper",
      "Pita bread, lettuce, tomato, and garlic sauce for serving"
    ],
    instructions: [
      "Marinate chicken with olive oil, paprika, cumin, garlic, salt, and pepper for 1–2 hours.",
      "Cook chicken in a pan or oven until cooked through.",
      "Serve in pita with lettuce, tomato, and garlic sauce."
    ]
  },
  {
    name: "Baklava",
    diet: ["Vegetarian"],
    region: "Lebanon",
    calories: 300,
    protein: 4,
    fat: 15,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601050740176-2f5b77f0a5a7?auto=format&fit=crop&w=800&q=80",
    description: "Sweet pastry with layers of filo dough, nuts, and honey syrup.",
    ingredients: [
      "6 sheets filo pastry",
      "1 cup chopped walnuts or pistachios",
      "1/2 cup butter, melted",
      "1/2 cup honey",
      "1/4 cup sugar",
      "1 tsp cinnamon"
    ],
    instructions: [
      "Layer filo sheets in a greased pan, brushing each with melted butter.",
      "Sprinkle chopped nuts and cinnamon between layers.",
      "Bake at 180°C (350°F) for 30–35 minutes until golden.",
      "Drizzle with honey and sugar syrup while warm."
    ]
  }
],

"Bangladesh": [
  {
    name: "Biryani",
    diet: ["Non-Vegetarian"],
    region: "Bangladesh",
    calories: 550,
    protein: 25,
    fat: 20,
    carbs: 60,
    image: "/assets/images/ban.jpg",
    description: "Fragrant spiced rice dish with marinated meat, often served during special occasions.",
    ingredients: [
      "2 cups basmati rice",
      "300g chicken or mutton, marinated",
      "1 onion, sliced",
      "2 cloves garlic, minced",
      "1 tsp ginger paste",
      "1 tsp cumin powder",
      "1 tsp turmeric",
      "1/2 cup yogurt",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Marinate meat with yogurt, spices, and salt for 1–2 hours.",
      "Fry onions until golden, add garlic and ginger.",
      "Cook meat until partially done.",
      "Layer partially cooked rice over meat, cover tightly, and cook on low heat 20–30 minutes.",
      "Serve hot."
    ]
  },
  {
    name: "Hilsa Fish Curry",
    diet: ["Pescatarian", "Gluten-Free"],
    region: "Bangladesh",
    calories: 400,
    protein: 30,
    fat: 20,
    carbs: 15,
    image: "/assets/images/hilsa.jpg",
    description: "Traditional curry made with Hilsa fish, mustard seeds, and spices.",
    ingredients: [
      "500g Hilsa fish",
      "2 tbsp mustard seeds or mustard paste",
      "1 onion, chopped",
      "1 tsp turmeric",
      "2 green chilies",
      "2 tbsp mustard oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat mustard oil, sauté onions and green chilies.",
      "Add turmeric and fish, cook gently on medium heat.",
      "Mix mustard paste with a little water and pour over fish.",
      "Simmer until fish is cooked and sauce thickens. Serve hot with rice."
    ]
  },
  {
    name: "Panta Bhat",
    diet: ["Vegan", "Gluten-Free"],
    region: "Bangladesh",
    calories: 200,
    protein: 5,
    fat: 2,
    carbs: 40,
    image: "/assets/images/bhata.jpg",
    description: "Fermented rice soaked overnight, traditionally eaten with fried fish and vegetables.",
    ingredients: [
      "2 cups cooked rice",
      "Water for soaking",
      "Salt to taste",
      "Optional: fried fish, chili, onion, and lemon for serving"
    ],
    instructions: [
      "Soak cooked rice in water overnight to ferment slightly.",
      "Add salt before eating.",
      "Serve with fried fish, chopped onion, chili, and lemon if desired."
    ]
  },
  {
    name: "Shutki Bhuna (Dry Fish Stir-fry)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Bangladesh",
    calories: 400,
    protein: 30,
    fat: 20,
    carbs: 15,
    image: "/assets/images/bhuna.jpg",
    description: "Spicy stir-fried dried fish with onions, garlic, and chili.",
    ingredients: [
      "200g dried fish (shutki), soaked and cleaned",
      "1 onion, sliced",
      "2 cloves garlic, minced",
      "2 green chilies, chopped",
      "2 tbsp mustard oil",
      "Salt and turmeric to taste"
    ],
    instructions: [
      "Heat mustard oil, sauté onions, garlic, and chilies.",
      "Add dried fish and turmeric, stir-fry gently until fish is crispy and aromatic.",
      "Serve with plain rice."
    ]
  },
  {
    name: "Rasgulla",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Bangladesh",
    calories: 250,
    protein: 5,
    fat: 5,
    carbs: 45,
    image: "/assets/images/rasgulla.jpg",
    description: "Soft, spongy sweet cheese balls soaked in sugar syrup.",
    ingredients: [
      "1 liter milk",
      "2 tbsp lemon juice",
      "1 cup sugar",
      "2 cups water",
      "1 tsp cardamom powder"
    ],
    instructions: [
      "Boil milk, add lemon juice to curdle, strain to collect chhena (cheese).",
      "Knead chhena until smooth, form into small balls.",
      "Boil sugar and water to make syrup, add cardamom.",
      "Cook cheese balls in syrup until they double in size. Serve chilled."
    ]
  },
  {
    name: "Mishti Doi",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Bangladesh",
    calories: 200,
    protein: 6,
    fat: 5,
    carbs: 30,
    image: "/assets/images/doi.jpg",
    description: "Sweetened yogurt dessert, creamy and caramel-flavored.",
    ingredients: [
      "1 liter full-fat yogurt",
      "1/2 cup sugar",
      "2 tbsp condensed milk (optional)"
    ],
    instructions: [
      "Boil milk, add sugar and simmer until slightly caramelized.",
      "Cool the milk and mix with yogurt.",
      "Pour into a clay pot or bowl and refrigerate 4–6 hours.",
      "Serve chilled."
    ]
  }
],

"Sri Lanka": [
  {
    name: "Kottu Roti",
    diet: ["Non-Vegetarian or Vegetarian"],
    region: "Sri Lanka",
    calories: 500,
    protein: 20,
    fat: 20,
    carbs: 55,
    image: "/assets/images/kutto.jpg",
    description: "Stir-fried shredded flatbread with vegetables, eggs, and optional meat, popular street food.",
    ingredients: [
      "4 pieces Godhamba roti or paratha, chopped",
      "1 onion, chopped",
      "1 carrot, chopped",
      "2 eggs",
      "100g chicken or beef (optional)",
      "2 tbsp oil",
      "2 tbsp soy sauce or Sri Lankan chili sauce"
    ],
    instructions: [
      "Heat oil, sauté onions and carrots until soft.",
      "Add meat if using, cook until done.",
      "Push ingredients aside, scramble eggs in the pan.",
      "Add shredded roti and sauce, stir-fry everything together for 5–7 minutes.",
      "Serve hot."
    ]
  },
  {
    name: "Hoppers (Appa)",
    diet: ["Vegetarian"],
    region: "Sri Lanka",
    calories: 200,
    protein: 5,
    fat: 5,
    carbs: 35,
    image: "/assets/images/appa.jpg",
    description: "Bowl-shaped pancake made from fermented rice flour and coconut milk, often served with curry or egg.",
    ingredients: [
      "1 cup rice flour",
      "1 cup coconut milk",
      "1 tsp sugar",
      "1/4 tsp yeast",
      "Pinch of salt",
      "Oil for pan"
    ],
    instructions: [
      "Mix rice flour, coconut milk, sugar, yeast, and salt. Let ferment 6–8 hours.",
      "Heat small amount of oil in a hopper pan or non-stick pan.",
      "Pour batter, swirl to form bowl shape, cook until edges are crisp and center soft.",
      "Serve with curry or egg."
    ]
  },
  {
    name: "Pol Sambol",
    diet: ["Vegan", "Gluten-Free"],
    region: "Sri Lanka",
    calories: 100,
    protein: 2,
    fat: 5,
    carbs: 10,
    image: "/assets/images/sambol.jpg",
    description: "Spicy coconut relish, commonly served as a side with rice or hoppers.",
    ingredients: [
      "1 cup freshly grated coconut",
      "1-2 red chilies or chili flakes",
      "1 small onion, finely chopped",
      "1 tbsp lime juice",
      "Salt to taste"
    ],
    instructions: [
      "Mix grated coconut, chili, onion, lime juice, and salt.",
      "Adjust spiciness and acidity as desired.",
      "Serve as a side with rice or hoppers."
    ]
  },
  {
    name: "Lamprais",
    diet: ["Non-Vegetarian"],
    region: "Sri Lanka",
    calories: 600,
    protein: 30,
    fat: 25,
    carbs: 65,
    image: "/assets/images/lampraise.jpg",
    description: "Dutch-influenced dish of rice, meat curry, and sambol, wrapped in banana leaf and baked.",
    ingredients: [
      "1 cup rice",
      "200g chicken or beef curry",
      "1 boiled egg, sliced",
      "1 tbsp pol sambol",
      "Banana leaves for wrapping"
    ],
    instructions: [
      "Cook rice and prepare meat curry.",
      "Place rice, curry, egg, and pol sambol on banana leaf.",
      "Wrap tightly and steam or bake 15–20 minutes.",
      "Serve warm."
    ]
  },
  {
    name: "Fish Ambul Thiyal",
    diet: ["Pescatarian", "Gluten-Free"],
    region: "Sri Lanka",
    calories: 350,
    protein: 30,
    fat: 15,
    carbs: 10,
    image: "/assets/images/fish.jpg",
    description: "Sour and spicy fish curry, a specialty from southern Sri Lanka.",
    ingredients: [
      "500g firm fish (tuna or mackerel), cut into pieces",
      "2 tbsp goraka (or tamarind paste)",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "1 tsp black pepper",
      "1 tsp chili powder",
      "2 tbsp coconut oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil, sauté onions and garlic until fragrant.",
      "Add spices and goraka, cook briefly.",
      "Add fish pieces and cook on medium heat until fish is done and sauce thickens.",
      "Serve with rice."
    ]
  },
  {
    name: "Wattalapam",
    diet: ["Vegetarian"],
    region: "Sri Lanka",
    calories: 250,
    protein: 6,
    fat: 10,
    carbs: 35,
    image: "/assets/images/watalapam.jpg",
    description: "Rich coconut milk and jaggery pudding flavored with cardamom, nutmeg, and cashews.",
    ingredients: [
      "1 cup coconut milk",
      "3/4 cup jaggery or brown sugar",
      "3 eggs",
      "1/4 tsp cardamom powder",
      "1/4 tsp nutmeg",
      "2 tbsp cashew nuts"
    ],
    instructions: [
      "Mix coconut milk, jaggery, eggs, and spices.",
      "Pour into a baking dish and steam or bake until set.",
      "Garnish with cashews and serve chilled."
    ]
  }
],

"Nepal": [
  {
    name: "Momo",
    diet: ["Non-Vegetarian or Vegetarian"],
    region: "Nepal",
    calories: 250,
    protein: 10,
    fat: 8,
    carbs: 30,
    image: "/assets/images/momo.jpg",
    description: "Nepalese dumplings filled with meat or vegetables, served steamed or fried with dipping sauce.",
    ingredients: [
      "1 cup all-purpose flour",
      "1/4 cup water",
      "100g minced chicken or vegetables",
      "1 small onion, finely chopped",
      "1 tsp ginger-garlic paste",
      "Salt and pepper to taste",
      "Oil for frying (optional)"
    ],
    instructions: [
      "Mix flour and water to form a smooth dough, let rest 30 minutes.",
      "Combine filling ingredients in a bowl.",
      "Roll dough into small circles, fill with mixture, and fold into dumplings.",
      "Steam for 10–15 minutes or shallow fry until golden.",
      "Serve with chili or tomato-based dipping sauce."
    ]
  },
  {
    name: "Dal Bhat",
    diet: ["Vegetarian or Non-Vegetarian"],
    region: "Nepal",
    calories: 400,
    protein: 15,
    fat: 10,
    carbs: 60,
    image: "/assets/images/dal.jpg",
    description: "Staple Nepalese meal of lentil soup served with rice and vegetable or meat curry.",
    ingredients: [
      "1 cup rice",
      "1/2 cup lentils",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "1 tsp turmeric",
      "1 tsp cumin",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Cook rice separately until fluffy.",
      "Cook lentils with water, turmeric, and salt until soft.",
      "Sauté onion and tomato with oil and spices, mix with lentils.",
      "Serve lentil soup over rice with optional side curry."
    ]
  },
  {
    name: "Sel Roti",
    diet: ["Vegetarian"],
    region: "Nepal",
    calories: 300,
    protein: 5,
    fat: 10,
    carbs: 50,
    image: "/assets/images/sel.jpg",
    description: "Traditional deep-fried rice flour doughnut, crispy outside and soft inside, usually eaten during festivals.",
    ingredients: [
      "2 cups rice flour",
      "1/2 cup sugar",
      "1/2 cup yogurt",
      "1/4 cup milk",
      "1/4 tsp cardamom powder",
      "Oil for deep frying"
    ],
    instructions: [
      "Mix rice flour, sugar, yogurt, milk, and cardamom into a smooth batter.",
      "Heat oil in a deep pan.",
      "Shape batter into rings and fry until golden brown.",
      "Drain excess oil and serve warm."
    ]
  },
  {
    name: "Gundruk Soup",
    diet: ["Vegan", "Gluten-Free"],
    region: "Nepal",
    calories: 150,
    protein: 5,
    fat: 2,
    carbs: 20,
    image: "/assets/images/gundruk.jpg",
    description: "Soup made from fermented leafy greens, rich in flavor and nutrients, commonly served with rice.",
    ingredients: [
      "1 cup gundruk (fermented mustard greens or spinach)",
      "1 small onion, chopped",
      "1 tomato, chopped",
      "1 tsp garlic, minced",
      "1 tsp ginger, minced",
      "2 cups water",
      "Salt and chili to taste"
    ],
    instructions: [
      "Boil water and add gundruk, cook 10 minutes.",
      "Sauté onion, tomato, garlic, and ginger, then add to soup.",
      "Simmer 5–10 minutes, season with salt and chili.",
      "Serve hot."
    ]
  },
  {
    name: "Chatamari",
    diet: ["Vegetarian or Non-Vegetarian"],
    region: "Nepal",
    calories: 250,
    protein: 10,
    fat: 8,
    carbs: 30,
    image: "/assets/images/chatamari.jpg",
    description: "Nepalese rice flour crepe, often topped with egg, meat, or vegetables, popular as street food.",
    ingredients: [
      "1 cup rice flour",
      "1/2 cup water",
      "1 egg (optional)",
      "50g minced meat or vegetables",
      "Salt and spices to taste",
      "Oil for cooking"
    ],
    instructions: [
      "Mix rice flour and water into a smooth batter with a pinch of salt.",
      "Heat a non-stick pan with oil.",
      "Pour batter to form a thin crepe, cook on medium heat.",
      "Add toppings like egg, meat, or vegetables, cover, and cook until done.",
      "Serve hot."
    ]
  },
  {
    name: "Yomari",
    diet: ["Vegetarian"],
    region: "Nepal",
    calories: 200,
    protein: 4,
    fat: 8,
    carbs: 30,
    image: "/assets/images/yomari.jpg",
    description: "Sweet steamed dumplings made from rice flour, filled with jaggery and sesame seeds, traditional during festivals.",
    ingredients: [
      "1 cup rice flour",
      "1/2 cup water",
      "1/4 cup jaggery, grated",
      "2 tbsp sesame seeds, roasted",
      "Pinch of salt"
    ],
    instructions: [
      "Mix rice flour and water to form soft dough.",
      "Prepare filling by mixing jaggery and sesame seeds.",
      "Shape dough into small dumplings, fill with jaggery mixture.",
      "Steam for 10–12 minutes until cooked through.",
      "Serve warm or at room temperature."
    ]
  }
],

"Bhutan": [
  {
    name: "Ema Datshi",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Bhutan",
    calories: 250,
    protein: 6,
    fat: 15,
    carbs: 20,
    image: "/assets/images/ema.jpg",
    description: "Spicy Bhutanese dish of chili peppers cooked with cheese, considered the national dish.",
    ingredients: [
      "200g chili peppers, chopped",
      "100g local cheese (datshi) or feta",
      "1 onion, sliced",
      "2 tomatoes, chopped",
      "2 tbsp butter or oil",
      "Salt to taste"
    ],
    instructions: [
      "Sauté onions in butter until soft.",
      "Add chopped chilies and tomatoes, cook 5 minutes.",
      "Add cheese and simmer until melted and creamy.",
      "Season with salt and serve hot with rice."
    ]
  },
  {
    name: "Phaksha Paa",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Bhutan",
    calories: 450,
    protein: 25,
    fat: 30,
    carbs: 10,
    image: "/assets/images/paa.jpg",
    description: "Pork cooked with radish and chili, a traditional Bhutanese dish often served with rice.",
    ingredients: [
      "300g pork belly, sliced",
      "1 small radish, sliced",
      "3-4 dried chilies, chopped",
      "1 onion, chopped",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil and sauté onion until golden.",
      "Add pork and cook until slightly browned.",
      "Add radish and chilies, cook until pork and radish are tender.",
      "Season with salt and serve with rice."
    ]
  },
  {
    name: "Jasha Maru",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Bhutan",
    calories: 400,
    protein: 30,
    fat: 20,
    carbs: 15,
    image: "/assets/images/maru.jpg",
    description: "Spicy chicken stew with ginger, garlic, and chili, a common home-cooked meal.",
    ingredients: [
      "300g chicken, chopped",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "1 inch ginger, minced",
      "3-4 dried chilies, chopped",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat oil, sauté onion, garlic, and ginger until fragrant.",
      "Add chicken and cook until slightly browned.",
      "Add chilies and a little water, simmer until chicken is cooked through.",
      "Season with salt and serve hot."
    ]
  },
  {
    name: "Red Rice",
    diet: ["Vegan", "Gluten-Free"],
    region: "Bhutan",
    calories: 200,
    protein: 5,
    fat: 2,
    carbs: 45,
    image: "/assets/images/red.jpg",
    description: "Staple Bhutanese red rice, nutty in flavor, served with various curries or stews.",
    ingredients: [
      "1 cup Bhutanese red rice",
      "2 cups water",
      "Pinch of salt"
    ],
    instructions: [
      "Rinse rice thoroughly.",
      "Boil water, add rice and salt.",
      "Cook on low heat 25–30 minutes until water is absorbed and rice is tender.",
      "Serve as a side dish with curries or stews."
    ]
  },
  {
    name: "Hoentay",
    diet: ["Vegetarian"],
    region: "Bhutan",
    calories: 250,
    protein: 6,
    fat: 10,
    carbs: 35,
    image: "/assets/images/hoentay.jpg",
    description: "Buckwheat dumplings stuffed with cheese and vegetables, popular in the Haa Valley.",
    ingredients: [
      "1 cup buckwheat flour",
      "1/4 cup water",
      "50g cheese",
      "50g spinach, chopped",
      "1 small onion, chopped",
      "Salt to taste"
    ],
    instructions: [
      "Mix buckwheat flour and water to form dough.",
      "Prepare filling by mixing cheese, spinach, onion, and salt.",
      "Roll dough into small circles, place filling in center, fold into dumplings.",
      "Steam or boil until cooked through. Serve hot."
    ]
  },
  {
    name: "Ezay",
    diet: ["Vegan", "Gluten-Free"],
    region: "Bhutan",
    calories: 100,
    protein: 2,
    fat: 5,
    carbs: 10,
    image: "/assets/images/ezay.jpg",
    description: "Bhutanese chili paste made with cheese, tomatoes, garlic, and chili, used as a condiment.",
    ingredients: [
      "2-3 dried red chilies",
      "50g cheese (optional for vegan, use tofu)",
      "1 small tomato",
      "1 clove garlic",
      "Salt to taste"
    ],
    instructions: [
      "Grind chilies, cheese, tomato, and garlic into a smooth paste.",
      "Add salt to taste.",
      "Serve as a spicy condiment with rice or main dishes."
    ]
  }
],

"Chile": [
  {
    name: "Empanadas de Pino",
    diet: ["Non-Vegetarian"],
    region: "Chile",
    calories: 350,
    protein: 15,
    fat: 15,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1601050870176-3f5b77f0a5b4?auto=format&fit=crop&w=800&q=80",
    description: "Baked pastry filled with seasoned beef, onions, raisins, and olives, a traditional Chilean snack.",
    ingredients: [
      "2 cups all-purpose flour",
      "100g butter",
      "1/2 cup water",
      "300g ground beef",
      "1 onion, chopped",
      "1 hard-boiled egg, chopped",
      "2 tbsp raisins",
      "4 olives, sliced",
      "Salt, pepper, cumin to taste"
    ],
    instructions: [
      "Prepare dough by mixing flour, butter, and water. Rest 30 minutes.",
      "Cook onion until soft, add beef and spices, cook until done. Mix in egg, raisins, and olives.",
      "Roll out dough, cut circles, place filling, fold and seal edges.",
      "Bake at 180°C (350°F) for 20–25 minutes until golden.",
      "Serve warm."
    ]
  },
  {
    name: "Cazuela",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Chile",
    calories: 400,
    protein: 25,
    fat: 15,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601050880176-4f5b77f0a5b5?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Chilean soup made with meat, potatoes, corn, and vegetables.",
    ingredients: [
      "200g chicken or beef",
      "1 potato, chopped",
      "1 ear of corn, cut into pieces",
      "1 carrot, chopped",
      "1/2 onion, chopped",
      "1/2 cup pumpkin, chopped",
      "2 tbsp oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Sauté onion in oil, add meat and brown slightly.",
      "Add water and bring to a boil.",
      "Add vegetables and simmer until meat and vegetables are cooked.",
      "Season with salt and pepper and serve hot."
    ]
  },
  {
    name: "Pastel de Choclo",
    diet: ["Vegetarian optional"],
    region: "Chile",
    calories: 450,
    protein: 15,
    fat: 20,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1601050890176-5f5b77f0a5b6?auto=format&fit=crop&w=800&q=80",
    description: "Corn pie layered with meat, onions, olives, raisins, and topped with a sweet corn mixture.",
    ingredients: [
      "300g ground beef",
      "1 onion, chopped",
      "2 tbsp raisins",
      "4 olives, sliced",
      "4 ears corn or 2 cups corn puree",
      "2 tbsp butter",
      "Salt, pepper, paprika to taste"
    ],
    instructions: [
      "Cook onion and beef with spices until done. Mix in raisins and olives.",
      "Prepare corn mixture with butter and seasonings.",
      "Layer beef mixture in a baking dish, cover with corn mixture.",
      "Bake at 180°C (350°F) for 20–25 minutes until golden.",
      "Serve warm."
    ]
  },
  {
    name: "Pebre",
    diet: ["Vegan", "Gluten-Free"],
    region: "Chile",
    calories: 50,
    protein: 1,
    fat: 2,
    carbs: 8,
    image: "https://images.unsplash.com/photo-1601050900176-6f5b77f0a5b7?auto=format&fit=crop&w=800&q=80",
    description: "Chilean condiment made of chopped tomatoes, onions, cilantro, garlic, and chili.",
    ingredients: [
      "2 tomatoes, finely chopped",
      "1 onion, finely chopped",
      "1-2 cloves garlic, minced",
      "1 bunch cilantro, chopped",
      "1-2 fresh chili peppers, chopped",
      "2 tbsp olive oil",
      "Salt to taste"
    ],
    instructions: [
      "Mix all ingredients in a bowl.",
      "Adjust seasoning and chili level as desired.",
      "Serve as a condiment with bread, meat, or rice."
    ]
  },
  {
    name: "Curanto",
    diet: ["Non-Vegetarian"],
    region: "Chile",
    calories: 500,
    protein: 35,
    fat: 25,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1601050910176-7f5b77f0a5b8?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Chilean method of cooking seafood, meat, potatoes, and vegetables in an earth oven.",
    ingredients: [
      "200g clams or mussels",
      "200g chicken or pork",
      "2 potatoes, sliced",
      "1 onion, sliced",
      "1 pumpkin, sliced",
      "Banana leaves or foil",
      "Salt and herbs to taste"
    ],
    instructions: [
      "Layer banana leaves or foil with potatoes, pumpkin, meat, and seafood.",
      "Season each layer with salt and herbs.",
      "Cover tightly and cook over hot stones or bake in the oven 1–1.5 hours.",
      "Serve hot."
    ]
  },
  {
    name: "Mote con Huesillo",
    diet: ["Vegan"],
    region: "Chile",
    calories: 150,
    protein: 3,
    fat: 1,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601050920176-8f5b77f0a5b9?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Chilean drink made from husked wheat and dried peaches in a sweet syrup.",
    ingredients: [
      "1 cup husked wheat (mote), cooked",
      "4 dried peaches (huesillos)",
      "1/2 cup sugar",
      "4 cups water",
      "Cinnamon stick (optional)"
    ],
    instructions: [
      "Boil water with sugar and cinnamon to make syrup.",
      "Add dried peaches and simmer until soft.",
      "Serve syrup and peaches over cooked mote, chilled or at room temperature."
    ]
  }
],

"Argentina": [
  {
    name: "Asado",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Argentina",
    calories: 600,
    protein: 40,
    fat: 45,
    carbs: 5,
    image: "https://images.unsplash.com/photo-1601050930176-9f5b77f0a5ba?auto=format&fit=crop&w=800&q=80",
    description: "Argentinian barbecue with various cuts of beef, cooked over open flames or charcoal.",
    ingredients: [
      "1 kg beef ribs or steaks",
      "Salt to taste",
      "Optional: chimichurri sauce"
    ],
    instructions: [
      "Season meat with salt.",
      "Grill over medium heat until desired doneness.",
      "Serve with chimichurri sauce and sides like salad or bread."
    ]
  },
  {
    name: "Empanadas Argentinas",
    diet: ["Non-Vegetarian or Vegetarian"],
    region: "Argentina",
    calories: 300,
    protein: 12,
    fat: 15,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1601050940176-af5b77f0a5bb?auto=format&fit=crop&w=800&q=80",
    description: "Baked or fried pastry filled with beef, chicken, cheese, or vegetables.",
    ingredients: [
      "2 cups all-purpose flour",
      "100g butter",
      "1/2 cup water",
      "300g ground beef or chicken",
      "1 onion, chopped",
      "1 boiled egg, chopped (optional)",
      "Olives, raisins (optional)",
      "Salt, pepper, paprika to taste"
    ],
    instructions: [
      "Prepare dough by mixing flour, butter, and water. Rest 30 minutes.",
      "Cook filling with meat, onion, spices, and optional ingredients.",
      "Roll dough, cut circles, add filling, fold and seal edges.",
      "Bake at 180°C (350°F) for 20–25 minutes or fry until golden.",
      "Serve warm."
    ]
  },
  {
    name: "Milanesa",
    diet: ["Non-Vegetarian"],
    region: "Argentina",
    calories: 400,
    protein: 25,
    fat: 20,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601050950176-bf5b77f0a5bc?auto=format&fit=crop&w=800&q=80",
    description: "Breaded and fried meat cutlet, similar to schnitzel, usually served with mashed potatoes or salad.",
    ingredients: [
      "2 chicken or beef cutlets",
      "1 cup breadcrumbs",
      "1 egg, beaten",
      "Salt and pepper",
      "Oil for frying"
    ],
    instructions: [
      "Season cutlets with salt and pepper.",
      "Dip in beaten egg, then coat with breadcrumbs.",
      "Fry in hot oil until golden and cooked through.",
      "Serve with mashed potatoes, salad, or fries."
    ]
  },
  {
    name: "Choripán",
    diet: ["Non-Vegetarian"],
    region: "Argentina",
    calories: 350,
    protein: 15,
    fat: 20,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601050960176-cf5b77f0a5bd?auto=format&fit=crop&w=800&q=80",
    description: "Grilled chorizo sausage served in a crusty bread roll, typically topped with chimichurri.",
    ingredients: [
      "2 chorizo sausages",
      "2 crusty bread rolls",
      "Chimichurri sauce"
    ],
    instructions: [
      "Grill chorizos until fully cooked.",
      "Place in bread rolls and top with chimichurri sauce.",
      "Serve hot."
    ]
  },
  {
    name: "Provoleta",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Argentina",
    calories: 300,
    protein: 20,
    fat: 25,
    carbs: 2,
    image: "https://images.unsplash.com/photo-1601050970176-df5b77f0a5be?auto=format&fit=crop&w=800&q=80",
    description: "Grilled provolone cheese served with oregano and chili flakes, popular as an appetizer.",
    ingredients: [
      "200g provolone cheese",
      "1 tsp dried oregano",
      "Pinch chili flakes (optional)",
      "Oil or butter for grilling"
    ],
    instructions: [
      "Heat a grill or skillet with oil or butter.",
      "Place provolone cheese and sprinkle with oregano and chili flakes.",
      "Grill until slightly melted and golden on the edges.",
      "Serve immediately."
    ]
  },
  {
    name: "Dulce de Leche",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Argentina",
    calories: 200,
    protein: 4,
    fat: 8,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601050980176-ef5b77f0a5bf?auto=format&fit=crop&w=800&q=80",
    description: "Sweet caramel-like spread made from slowly simmered milk and sugar, used in desserts or as a topping.",
    ingredients: [
      "2 cups milk",
      "1 cup sugar",
      "1/2 tsp baking soda",
      "1 tsp vanilla extract"
    ],
    instructions: [
      "Mix milk, sugar, and baking soda in a saucepan.",
      "Simmer on low heat, stirring frequently, until thick and caramel-colored (1–2 hours).",
      "Add vanilla extract, stir, and cool.",
      "Use as a spread, filling, or dessert topping."
    ]
  }
],

"Portugal": [
  {
    name: "Bacalhau à Brás",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Portugal",
    calories: 450,
    protein: 25,
    fat: 20,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1601050990176-0f5b77f0a5c0?auto=format&fit=crop&w=800&q=80",
    description: "Shredded salted cod with onions, potatoes, and scrambled eggs, garnished with parsley and olives.",
    ingredients: [
      "300g salted cod, desalted and shredded",
      "2 potatoes, julienned",
      "1 onion, chopped",
      "3 eggs, beaten",
      "2 tbsp olive oil",
      "Olives and parsley for garnish",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Sauté onion in olive oil until soft.",
      "Add shredded cod and cook 5 minutes.",
      "Fry potatoes until golden and mix with cod and onions.",
      "Add beaten eggs and stir until just cooked.",
      "Garnish with olives and parsley, serve hot."
    ]
  },
  {
    name: "Caldo Verde",
    diet: ["Vegetarian optional", "Gluten-Free"],
    region: "Portugal",
    calories: 200,
    protein: 5,
    fat: 5,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601051000176-1f5b77f0a5c1?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Portuguese green soup made with kale, potatoes, and chorizo slices.",
    ingredients: [
      "200g kale, thinly sliced",
      "2 potatoes, peeled and chopped",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "100g chorizo, sliced (optional)",
      "2 tbsp olive oil",
      "4 cups water or broth",
      "Salt to taste"
    ],
    instructions: [
      "Sauté onion and garlic in olive oil.",
      "Add potatoes and water, cook until tender.",
      "Blend soup until smooth, return to heat and add kale and chorizo.",
      "Simmer 5–10 minutes, season with salt and serve."
    ]
  },
  {
    name: "Pastéis de Nata",
    diet: ["Vegetarian"],
    region: "Portugal",
    calories: 250,
    protein: 4,
    fat: 15,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601051010176-2f5b77f0a5c2?auto=format&fit=crop&w=800&q=80",
    description: "Portuguese custard tarts with flaky pastry and sweet creamy filling, best served warm.",
    ingredients: [
      "1 sheet puff pastry",
      "1 cup milk",
      "3 tbsp flour",
      "1/2 cup sugar",
      "3 egg yolks",
      "1 tsp vanilla extract",
      "Cinnamon for dusting"
    ],
    instructions: [
      "Preheat oven to 200°C (400°F).",
      "Prepare custard by heating milk, sugar, flour, and egg yolks until thick.",
      "Roll pastry, cut into circles, place in muffin tins.",
      "Fill with custard and bake 15–20 minutes until golden.",
      "Dust with cinnamon and serve warm."
    ]
  },
  {
    name: "Francesinha",
    diet: ["Non-Vegetarian"],
    region: "Portugal",
    calories: 700,
    protein: 40,
    fat: 45,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1601051020176-3f5b77f0a5c3?auto=format&fit=crop&w=800&q=80",
    description: "Hearty sandwich from Porto, filled with meats, covered with melted cheese and spicy tomato sauce.",
    ingredients: [
      "2 slices bread",
      "100g cooked ham",
      "50g linguiça or smoked sausage",
      "50g roast beef or steak slices",
      "2 eggs (optional)",
      "50g cheese slices",
      "Tomato-beer sauce"
    ],
    instructions: [
      "Layer meats between bread slices.",
      "Top with cheese and bake until melted.",
      "Pour tomato-beer sauce over sandwich.",
      "Top with fried egg if using and serve hot."
    ]
  },
  {
    name: "Arroz de Marisco",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Portugal",
    calories: 400,
    protein: 25,
    fat: 15,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1601051030176-4f5b77f0a5c4?auto=format&fit=crop&w=800&q=80",
    description: "Portuguese seafood rice with a rich, slightly spicy tomato broth.",
    ingredients: [
      "1 cup rice",
      "200g shrimp",
      "200g clams",
      "100g squid, sliced",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "2 tomatoes, chopped",
      "2 tbsp olive oil",
      "4 cups fish or vegetable broth",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Sauté onion and garlic in olive oil.",
      "Add tomatoes and cook until soft.",
      "Add rice and broth, simmer until rice is almost cooked.",
      "Add seafood and cook until done.",
      "Season with salt and pepper and serve hot."
    ]
  },
  {
    name: "Bifana",
    diet: ["Non-Vegetarian"],
    region: "Portugal",
    calories: 300,
    protein: 20,
    fat: 15,
    carbs: 20,
    image: "https://images.unsplash.com/photo-1601051040176-5f5b77f0a5c5?auto=format&fit=crop&w=800&q=80",
    description: "Portuguese marinated pork sandwich, often served with mustard or piri-piri sauce.",
    ingredients: [
      "2 pork loin slices",
      "2 bread rolls",
      "2 cloves garlic, minced",
      "1 tsp paprika",
      "2 tbsp olive oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Marinate pork with garlic, paprika, salt, and pepper for 30 minutes.",
      "Cook pork in olive oil until fully cooked.",
      "Place in bread rolls and serve with mustard or piri-piri sauce."
    ]
  }
],

"Spain": [
  {
    name: "Paella Valenciana",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Spain",
    calories: 500,
    protein: 30,
    fat: 20,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1601051060176-6f5b77f0a5c6?auto=format&fit=crop&w=800&q=80",
    description: "Classic Spanish rice dish from Valencia with chicken, rabbit, vegetables, and saffron.",
    ingredients: [
      "1 cup Bomba rice",
      "200g chicken, chopped",
      "100g rabbit (optional)",
      "1/2 cup green beans",
      "1 tomato, grated",
      "1/2 tsp saffron",
      "3 cups chicken broth",
      "2 tbsp olive oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat olive oil in a paella pan and brown the meat.",
      "Add green beans and sauté briefly.",
      "Add grated tomato and cook 5 minutes.",
      "Add rice, saffron, and broth. Simmer without stirring until rice is cooked and liquid absorbed.",
      "Serve hot."
    ]
  },
  {
    name: "Tortilla Española",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Spain",
    calories: 300,
    protein: 8,
    fat: 15,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601051070176-7f5b77f0a5c7?auto=format&fit=crop&w=800&q=80",
    description: "Spanish omelette made with potatoes, onions, and eggs, often served as a tapa or main dish.",
    ingredients: [
      "4 eggs",
      "2 large potatoes, thinly sliced",
      "1 onion, sliced",
      "3 tbsp olive oil",
      "Salt to taste"
    ],
    instructions: [
      "Heat olive oil, cook potatoes and onions until soft.",
      "Beat eggs with salt, pour over potatoes and onions.",
      "Cook on low heat until set, flip to cook other side.",
      "Serve warm or at room temperature."
    ]
  },
  {
    name: "Gazpacho",
    diet: ["Vegan", "Gluten-Free"],
    region: "Spain",
    calories: 150,
    protein: 3,
    fat: 5,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601051080176-8f5b77f0a5c8?auto=format&fit=crop&w=800&q=80",
    description: "Cold tomato soup from Andalusia, perfect for hot summer days.",
    ingredients: [
      "4 ripe tomatoes",
      "1 cucumber, peeled",
      "1 red bell pepper",
      "1 small onion",
      "2 cloves garlic",
      "3 tbsp olive oil",
      "1 tbsp vinegar",
      "Salt to taste"
    ],
    instructions: [
      "Blend all vegetables until smooth.",
      "Add olive oil, vinegar, and salt, blend again.",
      "Chill for at least 2 hours before serving.",
      "Serve cold, optionally with bread cubes."
    ]
  },
  {
    name: "Churros con Chocolate",
    diet: ["Vegetarian"],
    region: "Spain",
    calories: 350,
    protein: 5,
    fat: 15,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1601051090176-9f5b77f0a5c9?auto=format&fit=crop&w=800&q=80",
    description: "Fried dough pastries sprinkled with sugar and served with thick hot chocolate.",
    ingredients: [
      "1 cup water",
      "1 cup flour",
      "2 tbsp sugar",
      "1 tbsp oil",
      "Pinch salt",
      "Oil for frying",
      "100g dark chocolate, melted"
    ],
    instructions: [
      "Boil water, sugar, salt, and oil. Remove from heat, add flour, mix into dough.",
      "Pipe dough into hot oil and fry until golden.",
      "Drain excess oil and sprinkle with sugar.",
      "Serve with melted chocolate for dipping."
    ]
  },
  {
    name: "Patatas Bravas",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Spain",
    calories: 250,
    protein: 4,
    fat: 15,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1601051100176-af5b77f0a5ca?auto=format&fit=crop&w=800&q=80",
    description: "Crispy fried potatoes served with a spicy tomato sauce, a popular tapa in Spain.",
    ingredients: [
      "3 potatoes, peeled and cubed",
      "3 tbsp olive oil",
      "1 cup tomato sauce",
      "1 tsp smoked paprika",
      "1/2 tsp chili powder",
      "Salt to taste"
    ],
    instructions: [
      "Boil potato cubes until slightly tender, drain.",
      "Fry potatoes in olive oil until crispy.",
      "Prepare sauce by mixing tomato sauce with paprika, chili, and salt, heat briefly.",
      "Serve potatoes topped with sauce."
    ]
  },
  {
    name: "Pulpo a la Gallega",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Spain",
    calories: 300,
    protein: 30,
    fat: 10,
    carbs: 10,
    image: "https://images.unsplash.com/photo-1601051110176-bf5b77f0a5cb?auto=format&fit=crop&w=800&q=80",
    description: "Galician-style octopus served with boiled potatoes, olive oil, and smoked paprika.",
    ingredients: [
      "500g octopus, cleaned",
      "2 potatoes, boiled",
      "2 tbsp olive oil",
      "1 tsp smoked paprika",
      "Salt to taste"
    ],
    instructions: [
      "Boil octopus until tender, slice into pieces.",
      "Slice boiled potatoes and arrange on a plate.",
      "Place octopus on potatoes, drizzle with olive oil, sprinkle with paprika and salt.",
      "Serve warm."
    ]
  }
],

"Hungary": [
  {
    name: "Gulyás (Goulash)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Hungary",
    calories: 450,
    protein: 30,
    fat: 20,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601051120176-cf5b77f0a5cc?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Hungarian soup/stew made with beef, paprika, potatoes, and vegetables.",
    ingredients: [
      "300g beef, cubed",
      "1 onion, chopped",
      "2 carrots, sliced",
      "2 potatoes, cubed",
      "2 tbsp sweet paprika",
      "2 tbsp oil",
      "4 cups beef broth",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Heat oil, sauté onions until golden.",
      "Add beef and brown on all sides.",
      "Add paprika, carrots, and potatoes, stir well.",
      "Pour in broth, simmer 1–1.5 hours until meat is tender.",
      "Season with salt and pepper and serve hot."
    ]
  },
  {
    name: "Lángos",
    diet: ["Vegetarian"],
    region: "Hungary",
    calories: 350,
    protein: 8,
    fat: 15,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1601051130176-df5b77f0a5cd?auto=format&fit=crop&w=800&q=80",
    description: "Fried dough, often topped with garlic, sour cream, or cheese; popular street food.",
    ingredients: [
      "2 cups all-purpose flour",
      "1 tsp salt",
      "1 tsp sugar",
      "1 tsp dry yeast",
      "3/4 cup warm water",
      "Oil for frying",
      "Toppings: garlic, sour cream, cheese"
    ],
    instructions: [
      "Mix flour, salt, sugar, and yeast, add water to form dough, let rise 1 hour.",
      "Shape dough into flat rounds.",
      "Fry in hot oil until golden.",
      "Top with garlic, sour cream, or cheese and serve."
    ]
  },
  {
    name: "Hortobágyi Palacsinta",
    diet: ["Non-Vegetarian"],
    region: "Hungary",
    calories: 400,
    protein: 20,
    fat: 15,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1601051140176-ef5b77f0a5ce?auto=format&fit=crop&w=800&q=80",
    description: "Savory crepes filled with meat (usually veal or chicken) and topped with paprika sauce.",
    ingredients: [
      "2 crepes",
      "150g cooked meat, shredded",
      "1 onion, chopped",
      "1 tbsp paprika",
      "2 tbsp sour cream",
      "2 tbsp butter",
      "Salt and pepper"
    ],
    instructions: [
      "Sauté onion in butter, add meat and paprika, cook 5 minutes.",
      "Fill crepes with meat mixture, roll, and place in baking dish.",
      "Top with sour cream and bake 10 minutes.",
      "Serve warm."
    ]
  },
  {
    name: "Töltött Káposzta (Stuffed Cabbage)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Hungary",
    calories: 400,
    protein: 25,
    fat: 20,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601051150176-ff5b77f0a5cf?auto=format&fit=crop&w=800&q=80",
    description: "Cabbage leaves stuffed with pork and rice, cooked in a tomato and paprika sauce.",
    ingredients: [
      "8 cabbage leaves",
      "300g ground pork",
      "1/2 cup rice",
      "1 onion, chopped",
      "2 cups tomato sauce",
      "1 tbsp paprika",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Mix pork, rice, onion, salt, and pepper.",
      "Place mixture on cabbage leaves, roll and secure.",
      "Cook rolls in tomato sauce with paprika 45–60 minutes.",
      "Serve hot."
    ]
  },
  {
    name: "Dobos Torta",
    diet: ["Vegetarian"],
    region: "Hungary",
    calories: 450,
    protein: 6,
    fat: 25,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1601051160176-0f5b77f0a5d0?auto=format&fit=crop&w=800&q=80",
    description: "Famous Hungarian layered sponge cake with chocolate buttercream and caramel topping.",
    ingredients: [
      "6 eggs",
      "150g sugar",
      "100g flour",
      "200g butter",
      "150g chocolate",
      "1 tsp vanilla extract",
      "Caramel for topping"
    ],
    instructions: [
      "Beat eggs with sugar, fold in flour, bake thin sponge layers.",
      "Prepare chocolate buttercream with butter and chocolate.",
      "Layer sponge cakes with buttercream, cover with caramel on top layer.",
      "Chill and serve in slices."
    ]
  },
  {
    name: "Paprikás Csirke (Chicken Paprikash)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Hungary",
    calories: 450,
    protein: 30,
    fat: 25,
    carbs: 20,
    image: "https://images.unsplash.com/photo-1601051170176-1f5b77f0a5d1?auto=format&fit=crop&w=800&q=80",
    description: "Chicken cooked in a creamy paprika sauce, often served with nokedli (dumplings) or rice.",
    ingredients: [
      "500g chicken pieces",
      "1 onion, chopped",
      "2 tbsp paprika",
      "1/2 cup sour cream",
      "2 tbsp oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Sauté onion in oil, add chicken and brown.",
      "Add paprika and stir well.",
      "Cover and simmer 30–40 minutes until chicken is cooked.",
      "Stir in sour cream before serving.",
      "Serve with dumplings or rice."
    ]
  }
],

"Poland": [
  {
    name: "Pierogi",
    diet: ["Vegetarian or Non-Vegetarian"],
    region: "Poland",
    calories: 300,
    protein: 10,
    fat: 8,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1601051180176-2f5b77f0a5d2?auto=format&fit=crop&w=800&q=80",
    description: "Dumplings filled with potato, cheese, meat, or mushrooms, boiled or fried.",
    ingredients: [
      "2 cups flour",
      "1/2 cup water",
      "1 egg",
      "Pinch salt",
      "Filling: mashed potatoes with cheese, sauerkraut, or ground meat"
    ],
    instructions: [
      "Mix flour, egg, water, and salt to form dough, rest 30 minutes.",
      "Roll out dough, cut circles, add filling, fold and seal edges.",
      "Boil in salted water until they float. Optionally fry after boiling.",
      "Serve warm with sour cream."
    ]
  },
  {
    name: "Bigos (Hunter’s Stew)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Poland",
    calories: 400,
    protein: 25,
    fat: 20,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1601051190176-3f5b77f0a5d3?auto=format&fit=crop&w=800&q=80",
    description: "Hearty stew with sauerkraut, fresh cabbage, and various meats, seasoned with paprika and spices.",
    ingredients: [
      "200g sauerkraut",
      "200g fresh cabbage, chopped",
      "200g pork or beef, cubed",
      "100g smoked sausage, sliced",
      "1 onion, chopped",
      "2 tbsp tomato paste",
      "2 tbsp oil",
      "Salt, pepper, paprika to taste"
    ],
    instructions: [
      "Sauté onion and meat in oil until browned.",
      "Add cabbage, sauerkraut, tomato paste, and spices.",
      "Simmer 1–2 hours until flavors combine.",
      "Serve hot with bread or potatoes."
    ]
  },
  {
    name: "Żurek",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Poland",
    calories: 350,
    protein: 15,
    fat: 20,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601051200176-4f5b77f0a5d4?auto=format&fit=crop&w=800&q=80",
    description: "Sour rye soup with sausage, potatoes, and sometimes boiled eggs, traditional Easter dish.",
    ingredients: [
      "2 cups sour rye starter (żur)",
      "100g smoked sausage, sliced",
      "2 potatoes, cubed",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "1 tsp marjoram",
      "Salt and pepper",
      "Optional: boiled egg for serving"
    ],
    instructions: [
      "Sauté onion and garlic in a pot, add potatoes and sausage.",
      "Pour in rye starter and water, bring to boil.",
      "Season with marjoram, salt, and pepper, simmer 15–20 minutes.",
      "Serve with boiled egg if desired."
    ]
  },
  {
    name: "Placki Ziemniaczane (Potato Pancakes)",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Poland",
    calories: 250,
    protein: 4,
    fat: 12,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1601051210176-5f5b77f0a5d5?auto=format&fit=crop&w=800&q=80",
    description: "Crispy fried potato pancakes, often served with sour cream or mushroom sauce.",
    ingredients: [
      "4 large potatoes, grated",
      "1 onion, grated",
      "1 egg",
      "2 tbsp flour (optional)",
      "Salt and pepper",
      "Oil for frying"
    ],
    instructions: [
      "Grate potatoes and onion, squeeze out excess water.",
      "Mix with egg, flour, salt, and pepper.",
      "Fry spoonfuls in hot oil until golden and crispy.",
      "Serve with sour cream or sauce."
    ]
  },
  {
    name: "Kiełbasa",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Poland",
    calories: 350,
    protein: 20,
    fat: 30,
    carbs: 2,
    image: "https://images.unsplash.com/photo-1601051220176-6f5b77f0a5d6?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Polish sausage, smoked or fresh, served grilled, boiled, or fried.",
    ingredients: [
      "500g Polish sausage (kiełbasa)",
      "Optional: mustard or sauerkraut for serving"
    ],
    instructions: [
      "Grill, boil, or fry the sausage until cooked through.",
      "Serve with mustard or sauerkraut."
    ]
  },
  {
    name: "Sernik (Polish Cheesecake)",
    diet: ["Vegetarian"],
    region: "Poland",
    calories: 400,
    protein: 10,
    fat: 25,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601051230176-7f5b77f0a5d7?auto=format&fit=crop&w=800&q=80",
    description: "Polish cheesecake made with twaróg (curd cheese), often with a biscuit base and raisins.",
    ingredients: [
      "500g twaróg or cream cheese",
      "3 eggs",
      "1/2 cup sugar",
      "1 tsp vanilla extract",
      "100g biscuit crumbs",
      "50g butter, melted",
      "Optional: raisins"
    ],
    instructions: [
      "Mix biscuit crumbs with melted butter, press into a baking pan for base.",
      "Blend twaróg with eggs, sugar, vanilla, and raisins.",
      "Pour over base and bake at 180°C (350°F) for 50–60 minutes.",
      "Cool before serving."
    ]
  }
],

"Egypt": [
  {
    name: "Koshari",
    diet: ["Vegan"],
    region: "Egypt",
    calories: 450,
    protein: 15,
    fat: 10,
    carbs: 75,
    image: "https://images.unsplash.com/photo-1601051240176-8f5b77f0a5d8?auto=format&fit=crop&w=800&q=80",
    description: "Popular Egyptian street food made with rice, lentils, pasta, chickpeas, tomato sauce, and fried onions.",
    ingredients: [
      "1 cup rice",
      "1/2 cup lentils",
      "1/2 cup macaroni or small pasta",
      "1/2 cup chickpeas, cooked",
      "1 onion, sliced and fried",
      "2 cups tomato sauce",
      "1 tsp cumin",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Cook rice, lentils, and pasta separately.",
      "Mix together with chickpeas and tomato sauce.",
      "Top with fried onions, season with cumin, salt, and pepper.",
      "Serve hot."
    ]
  },
  {
    name: "Ful Medames",
    diet: ["Vegan", "Gluten-Free"],
    region: "Egypt",
    calories: 300,
    protein: 15,
    fat: 8,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1601051250176-9f5b77f0a5d9?auto=format&fit=crop&w=800&q=80",
    description: "Slow-cooked fava beans seasoned with olive oil, lemon juice, garlic, and cumin, a staple breakfast dish.",
    ingredients: [
      "2 cups fava beans, soaked overnight",
      "3 tbsp olive oil",
      "2 cloves garlic, minced",
      "1 lemon, juiced",
      "1 tsp cumin",
      "Salt to taste"
    ],
    instructions: [
      "Cook fava beans until tender.",
      "Mash slightly, mix with olive oil, garlic, lemon juice, cumin, and salt.",
      "Serve warm with bread."
    ]
  },
  {
    name: "Mahshi",
    diet: ["Vegetarian or Non-Vegetarian"],
    region: "Egypt",
    calories: 350,
    protein: 10,
    fat: 12,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1601051260176-af5b77f0a5da?auto=format&fit=crop&w=800&q=80",
    description: "Vegetables like zucchini, peppers, or eggplants stuffed with rice, herbs, and sometimes meat.",
    ingredients: [
      "4 zucchini or bell peppers",
      "1 cup rice",
      "1 onion, chopped",
      "1 tomato, chopped",
      "2 tbsp parsley, chopped",
      "100g ground meat (optional)",
      "2 tbsp olive oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Prepare vegetables by hollowing them.",
      "Mix rice, onion, tomato, parsley, and optional meat.",
      "Stuff vegetables with mixture, place in pot, add water, cover, and simmer 40–50 minutes.",
      "Serve hot."
    ]
  },
  {
    name: "Molokhia",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Egypt",
    calories: 300,
    protein: 20,
    fat: 15,
    carbs: 15,
    image: "https://images.unsplash.com/photo-1601051270176-bf5b77f0a5db?auto=format&fit=crop&w=800&q=80",
    description: "Green leafy soup made from jute leaves, usually served with chicken or rabbit and rice.",
    ingredients: [
      "200g molokhia leaves (chopped)",
      "2 cups chicken broth",
      "1 chicken breast, cooked and shredded",
      "2 cloves garlic, minced",
      "2 tbsp olive oil",
      "1 tsp coriander",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Heat olive oil, sauté garlic and coriander briefly.",
      "Add chicken broth and bring to boil.",
      "Add molokhia leaves, cook 5–10 minutes until leaves are tender.",
      "Add shredded chicken, season, and serve with rice."
    ]
  },
  {
    name: "Kebda Eskandarani",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Egypt",
    calories: 400,
    protein: 30,
    fat: 25,
    carbs: 10,
    image: "https://images.unsplash.com/photo-1601051280176-cf5b77f0a5dc?auto=format&fit=crop&w=800&q=80",
    description: "Alexandrian-style spicy liver, sautéed with garlic, chili, and cumin, often served with bread.",
    ingredients: [
      "300g beef or lamb liver, sliced",
      "2 cloves garlic, minced",
      "1 tsp chili flakes",
      "1 tsp cumin",
      "2 tbsp olive oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Heat olive oil, sauté garlic and spices.",
      "Add liver slices, cook 5–7 minutes until done.",
      "Season with salt and pepper, serve hot with bread."
    ]
  },
  {
    name: "Basbousa",
    diet: ["Vegetarian", "Gluten-Free optional"],
    region: "Egypt",
    calories: 300,
    protein: 4,
    fat: 12,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1601051290176-df5b77f0a5dd?auto=format&fit=crop&w=800&q=80",
    description: "Semolina cake soaked in sweet syrup, a popular Egyptian dessert.",
    ingredients: [
      "1 cup semolina",
      "1/2 cup sugar",
      "1/2 cup yogurt",
      "1/4 cup melted butter",
      "1 tsp baking powder",
      "1/4 cup almonds (optional)",
      "Syrup: 1 cup sugar + 1/2 cup water + 1 tsp lemon juice"
    ],
    instructions: [
      "Mix semolina, sugar, yogurt, butter, and baking powder to form batter.",
      "Pour into a greased baking pan, score squares, add almonds on top.",
      "Bake at 180°C (350°F) for 25–30 minutes.",
      "Pour cooled sugar syrup over hot cake, let absorb, serve."
    ]
  }
],

"Australia": [
  {
    name: "Meat Pie",
    diet: ["Non-Vegetarian"],
    region: "Australia",
    calories: 450,
    protein: 25,
    fat: 25,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1601051300176-ef5b77f0a5de?auto=format&fit=crop&w=800&q=80",
    description: "Flaky pastry filled with minced meat, gravy, and sometimes vegetables, a classic Australian snack.",
    ingredients: [
      "500g minced beef",
      "1 onion, chopped",
      "2 tbsp flour",
      "1 cup beef broth",
      "1 tsp Worcestershire sauce",
      "Salt and pepper",
      "2 sheets puff pastry"
    ],
    instructions: [
      "Sauté onion and beef until browned.",
      "Add flour, cook 1 minute, then stir in beef broth and Worcestershire sauce. Simmer until thickened.",
      "Fill pastry sheets with meat mixture, cover with top sheet, seal edges.",
      "Bake at 200°C (400°F) for 20–25 minutes until golden."
    ]
  },
  {
    name: "Lamingtons",
    diet: ["Vegetarian"],
    region: "Australia",
    calories: 300,
    protein: 5,
    fat: 15,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1601051310176-ff5b77f0a5df?auto=format&fit=crop&w=800&q=80",
    description: "Sponge cake squares coated in chocolate and rolled in desiccated coconut, iconic Australian dessert.",
    ingredients: [
      "1 sponge cake, cut into squares",
      "100g dark chocolate",
      "1/4 cup milk",
      "1 cup desiccated coconut"
    ],
    instructions: [
      "Melt chocolate with milk to form a smooth coating.",
      "Dip each sponge square in chocolate, then roll in coconut.",
      "Place on a tray to set before serving."
    ]
  },
  {
    name: "Vegemite on Toast",
    diet: ["Vegan"],
    region: "Australia",
    calories: 150,
    protein: 4,
    fat: 2,
    carbs: 28,
    image: "https://images.unsplash.com/photo-1601051320176-0f5b77f0a5e0?auto=format&fit=crop&w=800&q=80",
    description: "Simple breakfast of toasted bread spread with Vegemite, an iconic Australian yeast extract.",
    ingredients: [
      "2 slices bread, toasted",
      "1–2 tsp Vegemite",
      "Butter (optional)"
    ],
    instructions: [
      "Spread a thin layer of butter on toast if using.",
      "Spread Vegemite evenly on top.",
      "Serve immediately."
    ]
  },
  {
    name: "Barramundi Fillet",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Australia",
    calories: 350,
    protein: 30,
    fat: 20,
    carbs: 5,
    image: "https://images.unsplash.com/photo-1601051330176-1f5b77f0a5e1?auto=format&fit=crop&w=800&q=80",
    description: "Pan-seared barramundi, a popular Australian fish, served with lemon and herbs.",
    ingredients: [
      "2 barramundi fillets",
      "2 tbsp olive oil",
      "1 lemon, sliced",
      "Salt and pepper",
      "Fresh herbs (parsley or dill)"
    ],
    instructions: [
      "Season fish with salt and pepper.",
      "Heat olive oil in a pan, sear fillets 3–4 minutes each side until golden.",
      "Serve with lemon slices and herbs."
    ]
  },
  {
    name: "Anzac Biscuits",
    diet: ["Vegetarian"],
    region: "Australia",
    calories: 200,
    protein: 3,
    fat: 8,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1601051340176-2f5b77f0a5e2?auto=format&fit=crop&w=800&q=80",
    description: "Crispy oat and coconut biscuits originally made for ANZAC soldiers, sweet and nutty.",
    ingredients: [
      "1 cup rolled oats",
      "1 cup flour",
      "1 cup sugar",
      "1 cup desiccated coconut",
      "125g butter",
      "2 tbsp golden syrup",
      "1 tsp baking soda"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Mix oats, flour, sugar, and coconut.",
      "Melt butter with golden syrup, stir in baking soda, then combine with dry ingredients.",
      "Spoon onto baking tray, flatten slightly, bake 10–12 minutes until golden."
    ]
  },
  {
    name: "Chicken Parmigiana",
    diet: ["Non-Vegetarian"],
    region: "Australia",
    calories: 500,
    protein: 35,
    fat: 25,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601051350176-3f5b77f0a5e3?auto=format&fit=crop&w=800&q=80",
    description: "Breaded chicken schnitzel topped with tomato sauce and melted cheese, served with salad or chips.",
    ingredients: [
      "2 chicken breasts, flattened",
      "1 cup breadcrumbs",
      "1 egg, beaten",
      "1/2 cup tomato sauce",
      "1/2 cup grated mozzarella cheese",
      "Salt and pepper",
      "Oil for frying"
    ],
    instructions: [
      "Season chicken with salt and pepper.",
      "Coat in egg and breadcrumbs.",
      "Fry until golden and cooked through.",
      "Top with tomato sauce and cheese, bake 10 minutes until cheese melts.",
      "Serve with salad or fries."
    ]
  }
],

"New Zealand": [
  {
    name: "Hangi",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "New Zealand",
    calories: 500,
    protein: 30,
    fat: 25,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601051360176-4f5b77f0a5e4?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Maori method of cooking meat and vegetables in an earth oven, giving smoky, tender results.",
    ingredients: [
      "1 kg lamb or chicken",
      "4 potatoes",
      "4 carrots",
      "1 pumpkin, chopped",
      "Salt and pepper",
      "Optional: cabbage or other root vegetables"
    ],
    instructions: [
      "Wrap meat and vegetables in foil or banana leaves.",
      "Place in preheated pit with hot stones, cover with soil, cook 4–6 hours.",
      "Uncover and serve hot."
    ]
  },
  {
    name: "Pavlova",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "New Zealand",
    calories: 350,
    protein: 6,
    fat: 10,
    carbs: 60,
    image: "https://images.unsplash.com/photo-1601051370176-5f5b77f0a5e5?auto=format&fit=crop&w=800&q=80",
    description: "Meringue-based dessert with crisp crust, soft center, topped with whipped cream and fresh fruits.",
    ingredients: [
      "4 egg whites",
      "1 cup sugar",
      "1 tsp vinegar",
      "1 tsp cornflour",
      "1 cup whipped cream",
      "Fresh fruits (kiwi, berries, passionfruit)"
    ],
    instructions: [
      "Preheat oven to 120°C (250°F).",
      "Beat egg whites until stiff, gradually add sugar, then vinegar and cornflour.",
      "Shape meringue on baking tray, bake 1–1.5 hours until crisp outside.",
      "Cool, top with whipped cream and fruits, serve immediately."
    ]
  },
  {
    name: "Fish and Chips",
    diet: ["Non-Vegetarian"],
    region: "New Zealand",
    calories: 600,
    protein: 25,
    fat: 35,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1601051380176-6f5b77f0a5e6?auto=format&fit=crop&w=800&q=80",
    description: "Battered and fried fish fillets served with crispy chips, a classic Kiwi takeaway favorite.",
    ingredients: [
      "2 white fish fillets (e.g., hoki, snapper)",
      "1 cup flour",
      "1 tsp baking powder",
      "1/2 cup cold water",
      "Salt and pepper",
      "Oil for frying",
      "Potatoes for chips"
    ],
    instructions: [
      "Cut potatoes into chips, fry or bake until golden.",
      "Mix flour, baking powder, water, salt, and pepper to make batter.",
      "Dip fish fillets in batter, fry until golden and cooked.",
      "Serve with chips and lemon wedges."
    ]
  },
  {
    name: "Lamb Roast",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "New Zealand",
    calories: 450,
    protein: 35,
    fat: 25,
    carbs: 10,
    image: "https://images.unsplash.com/photo-1601051390176-7f5b77f0a5e7?auto=format&fit=crop&w=800&q=80",
    description: "Classic New Zealand roast lamb, often served with mint sauce and roasted vegetables.",
    ingredients: [
      "1 kg lamb leg or shoulder",
      "2 tbsp olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper",
      "Fresh rosemary or thyme",
      "Potatoes and carrots for roasting"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Rub lamb with oil, garlic, herbs, salt, and pepper.",
      "Roast lamb with vegetables 1–1.5 hours until cooked to desired doneness.",
      "Rest meat before slicing, serve with vegetables and mint sauce."
    ]
  },
  {
    name: "Kumara Mash",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "New Zealand",
    calories: 200,
    protein: 2,
    fat: 8,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601051400176-8f5b77f0a5e8?auto=format&fit=crop&w=800&q=80",
    description: "Mashed sweet potatoes (kumara), a common side dish in New Zealand meals.",
    ingredients: [
      "500g kumara (sweet potatoes), peeled and chopped",
      "2 tbsp butter",
      "1/4 cup milk",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Boil kumara until tender, drain.",
      "Mash with butter and milk until smooth.",
      "Season with salt and pepper, serve warm."
    ]
  },
  {
    name: "Hokey Pokey Ice Cream",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "New Zealand",
    calories: 300,
    protein: 4,
    fat: 15,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1601051410176-9f5b77f0a5e9?auto=format&fit=crop&w=800&q=80",
    description: "Vanilla ice cream with crunchy honeycomb toffee pieces, iconic New Zealand dessert.",
    ingredients: [
      "2 cups vanilla ice cream",
      "100g honeycomb toffee, broken into pieces"
    ],
    instructions: [
      "Slightly soften ice cream.",
      "Fold in honeycomb toffee pieces evenly.",
      "Refreeze until firm, serve scoops with extra toffee if desired."
    ]
  }
],

"Cyprus": [
  {
    name: "Halloumi Cheese",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Cyprus",
    calories: 300,
    protein: 20,
    fat: 25,
    carbs: 2,
    image: "https://images.unsplash.com/photo-1601051420176-af5b77f0a5ea?auto=format&fit=crop&w=800&q=80",
    description: "Semi-hard, salty cheese made from a mix of goat’s and sheep’s milk, often grilled or fried.",
    ingredients: [
      "200g halloumi cheese",
      "Olive oil for grilling",
      "Optional: lemon wedges for serving"
    ],
    instructions: [
      "Slice halloumi into thick pieces.",
      "Heat a pan with a little olive oil.",
      "Grill slices 2–3 minutes each side until golden.",
      "Serve warm with lemon wedges."
    ]
  },
  {
    name: "Souvlaki",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Cyprus",
    calories: 400,
    protein: 30,
    fat: 20,
    carbs: 20,
    image: "https://images.unsplash.com/photo-1601051430176-bf5b77f0a5eb?auto=format&fit=crop&w=800&q=80",
    description: "Marinated meat skewers, usually pork or chicken, grilled and served with pita or salad.",
    ingredients: [
      "500g pork or chicken, cubed",
      "2 tbsp olive oil",
      "2 cloves garlic, minced",
      "1 tsp oregano",
      "Salt and pepper",
      "Pita bread and salad for serving"
    ],
    instructions: [
      "Marinate meat with olive oil, garlic, oregano, salt, and pepper for at least 1 hour.",
      "Thread meat onto skewers.",
      "Grill on medium heat 10–15 minutes until cooked through.",
      "Serve with pita and salad."
    ]
  },
  {
    name: "Sheftalia",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Cyprus",
    calories: 350,
    protein: 25,
    fat: 25,
    carbs: 5,
    image: "https://images.unsplash.com/photo-1601051440176-cf5b77f0a5ec?auto=format&fit=crop&w=800&q=80",
    description: "Cypriot sausage made from minced pork or lamb wrapped in caul fat, grilled until juicy.",
    ingredients: [
      "300g minced pork or lamb",
      "1 onion, finely chopped",
      "2 tbsp parsley, chopped",
      "Salt and pepper",
      "Caul fat for wrapping"
    ],
    instructions: [
      "Mix meat with onion, parsley, salt, and pepper.",
      "Form small sausage shapes and wrap in caul fat.",
      "Grill on medium heat 10–12 minutes until cooked and slightly crispy.",
      "Serve hot."
    ]
  },
  {
    name: "Tava",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Cyprus",
    calories: 450,
    protein: 30,
    fat: 25,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601051450176-df5b77f0a5ed?auto=format&fit=crop&w=800&q=80",
    description: "Oven-baked lamb with vegetables and local spices, a hearty Cypriot main dish.",
    ingredients: [
      "500g lamb, cubed",
      "2 potatoes, cubed",
      "1 onion, sliced",
      "2 tomatoes, chopped",
      "2 tbsp olive oil",
      "1 tsp paprika",
      "Salt and pepper"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Mix lamb and vegetables with olive oil, paprika, salt, and pepper.",
      "Place in a baking dish and cover with foil.",
      "Bake 1–1.5 hours until lamb is tender.",
      "Serve hot."
    ]
  },
  {
    name: "Kleftiko",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Cyprus",
    calories: 500,
    protein: 35,
    fat: 30,
    carbs: 20,
    image: "https://images.unsplash.com/photo-1601051460176-ef5b77f0a5ee?auto=format&fit=crop&w=800&q=80",
    description: "Slow-cooked lamb with herbs, garlic, and lemon, traditionally wrapped in parchment and baked until tender.",
    ingredients: [
      "1 kg lamb shoulder",
      "4 cloves garlic, sliced",
      "2 tbsp olive oil",
      "1 lemon, sliced",
      "2 tsp oregano",
      "Salt and pepper"
    ],
    instructions: [
      "Preheat oven to 160°C (320°F).",
      "Rub lamb with olive oil, garlic, oregano, salt, and pepper.",
      "Place lemon slices on top, wrap tightly in parchment or foil.",
      "Bake 3–4 hours until meat is tender.",
      "Serve with roasted vegetables or potatoes."
    ]
  },
  {
    name: "Loukoumades",
    diet: ["Vegetarian"],
    region: "Cyprus",
    calories: 300,
    protein: 4,
    fat: 12,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1601051470176-ff5b77f0a5ef?auto=format&fit=crop&w=800&q=80",
    description: "Small deep-fried dough balls soaked in honey syrup and sprinkled with cinnamon, popular Cypriot dessert.",
    ingredients: [
      "1 cup flour",
      "1 tsp yeast",
      "1/2 cup warm water",
      "Oil for frying",
      "Honey and cinnamon for topping"
    ],
    instructions: [
      "Mix flour, yeast, and warm water, let rise 1 hour.",
      "Heat oil in a deep pan.",
      "Drop spoonfuls of dough into hot oil, fry until golden.",
      "Drain, drizzle with honey, sprinkle cinnamon, serve warm."
    ]
  }
],

"Greece": [
  {
    name: "Moussaka",
    diet: ["Non-Vegetarian"],
    region: "Greece",
    calories: 500,
    protein: 25,
    fat: 30,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1601051480176-0f5b77f0a5f0?auto=format&fit=crop&w=800&q=80",
    description: "Layered casserole with eggplant, minced meat, and béchamel sauce, a classic Greek comfort food.",
    ingredients: [
      "2 large eggplants, sliced",
      "500g minced beef or lamb",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "1 cup tomato sauce",
      "1/2 cup grated cheese",
      "Béchamel sauce",
      "Olive oil, salt, pepper"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Fry or bake eggplant slices until soft.",
      "Sauté onion and garlic, add minced meat and cook until browned, add tomato sauce and season.",
      "Layer eggplant and meat in a baking dish, pour béchamel sauce on top, sprinkle cheese.",
      "Bake 40–50 minutes until golden, serve warm."
    ]
  },
  {
    name: "Souvlaki",
    diet: ["Non-Vegetarian"],
    region: "Greece",
    calories: 400,
    protein: 30,
    fat: 20,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601051490176-1f5b77f0a5f1?auto=format&fit=crop&w=800&q=80",
    description: "Grilled meat skewers, often served with pita, tzatziki, and salad.",
    ingredients: [
      "500g pork or chicken, cubed",
      "2 tbsp olive oil",
      "1 tsp oregano",
      "2 cloves garlic, minced",
      "Salt and pepper",
      "Pita bread and tzatziki for serving"
    ],
    instructions: [
      "Marinate meat with olive oil, garlic, oregano, salt, and pepper for at least 1 hour.",
      "Thread onto skewers and grill 10–15 minutes until cooked.",
      "Serve with pita and tzatziki."
    ]
  },
  {
    name: "Spanakopita",
    diet: ["Vegetarian"],
    region: "Greece",
    calories: 300,
    protein: 10,
    fat: 20,
    carbs: 20,
    image: "https://images.unsplash.com/photo-1601051500176-2f5b77f0a5f2?auto=format&fit=crop&w=800&q=80",
    description: "Flaky filo pastry pie filled with spinach, feta cheese, and herbs.",
    ingredients: [
      "200g spinach, chopped",
      "100g feta cheese, crumbled",
      "1 onion, chopped",
      "2 eggs, beaten",
      "Filo pastry sheets",
      "2 tbsp olive oil"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Sauté onion and spinach, let cool, mix with feta and eggs.",
      "Layer filo sheets in baking dish, brush with olive oil, add filling, cover with more filo.",
      "Bake 30–35 minutes until golden."
    ]
  },
  {
    name: "Greek Salad",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Greece",
    calories: 200,
    protein: 5,
    fat: 15,
    carbs: 10,
    image: "https://images.unsplash.com/photo-1601051510176-3f5b77f0a5f3?auto=format&fit=crop&w=800&q=80",
    description: "Fresh salad with tomatoes, cucumbers, onions, olives, and feta cheese.",
    ingredients: [
      "2 tomatoes, chopped",
      "1 cucumber, sliced",
      "1/2 red onion, sliced",
      "1/2 cup olives",
      "100g feta cheese, cubed",
      "2 tbsp olive oil",
      "1 tsp oregano",
      "Salt and pepper"
    ],
    instructions: [
      "Combine vegetables and olives in a bowl.",
      "Top with feta cheese.",
      "Drizzle with olive oil, sprinkle oregano, season with salt and pepper, serve fresh."
    ]
  },
  {
    name: "Baklava",
    diet: ["Vegetarian"],
    region: "Greece",
    calories: 400,
    protein: 6,
    fat: 25,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1601051520176-4f5b77f0a5f4?auto=format&fit=crop&w=800&q=80",
    description: "Layered filo pastry dessert with nuts and honey syrup, sweet and rich.",
    ingredients: [
      "200g filo pastry",
      "150g walnuts, chopped",
      "100g almonds, chopped",
      "100g butter, melted",
      "1 tsp cinnamon",
      "1 cup honey syrup (honey + water + sugar)"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Layer filo sheets in a baking dish, brushing with melted butter, sprinkle nuts and cinnamon between layers.",
      "Bake 30–40 minutes until golden.",
      "Pour honey syrup over hot baklava, let soak, serve when cooled."
    ]
  },
  {
    name: "Tzatziki",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Greece",
    calories: 100,
    protein: 3,
    fat: 8,
    carbs: 5,
    image: "https://images.unsplash.com/photo-1601051530176-5f5b77f0a5f5?auto=format&fit=crop&w=800&q=80",
    description: "Yogurt, cucumber, garlic, and herb dip, served as a side or with pita bread.",
    ingredients: [
      "1 cup Greek yogurt",
      "1/2 cucumber, grated",
      "1 clove garlic, minced",
      "1 tbsp olive oil",
      "1 tsp dill or mint",
      "Salt and pepper"
    ],
    instructions: [
      "Squeeze excess water from grated cucumber.",
      "Mix yogurt, cucumber, garlic, olive oil, herbs, salt, and pepper.",
      "Chill 30 minutes before serving."
    ]
  }
],

"Venezuela": [
  {
    name: "Arepas",
    diet: ["Vegetarian optional", "Gluten-Free"],
    region: "Venezuela",
    calories: 300,
    protein: 8,
    fat: 6,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1601051540176-6f5b77f0a5f6?auto=format&fit=crop&w=800&q=80",
    description: "Cornmeal flatbreads that can be grilled, baked, or fried, stuffed with various fillings like cheese, beans, or meat.",
    ingredients: [
      "2 cups pre-cooked cornmeal (arepa flour)",
      "2 1/2 cups water",
      "1 tsp salt",
      "Fillings: shredded cheese, black beans, shredded beef, avocado"
    ],
    instructions: [
      "Mix cornmeal, water, and salt to form dough. Let rest 5 minutes.",
      "Shape into round patties.",
      "Grill, bake, or fry until golden and cooked through.",
      "Cut open and fill with desired ingredients."
    ]
  },
  {
    name: "Pabellón Criollo",
    diet: ["Non-Vegetarian"],
    region: "Venezuela",
    calories: 550,
    protein: 30,
    fat: 25,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1601051550176-7f5b77f0a5f7?auto=format&fit=crop&w=800&q=80",
    description: "Venezuela’s national dish: shredded beef, black beans, rice, and fried plantains.",
    ingredients: [
      "500g shredded beef",
      "1 cup black beans, cooked",
      "1 cup white rice, cooked",
      "2 ripe plantains, sliced and fried",
      "Salt, pepper, oil"
    ],
    instructions: [
      "Cook shredded beef with onions, garlic, and seasonings.",
      "Serve beef with cooked black beans and rice.",
      "Add fried plantains on the side."
    ]
  },
  {
    name: "Cachapas",
    diet: ["Vegetarian optional"],
    region: "Venezuela",
    calories: 350,
    protein: 8,
    fat: 10,
    carbs: 55,
    image: "https://images.unsplash.com/photo-1601051560176-8f5b77f0a5f8?auto=format&fit=crop&w=800&q=80",
    description: "Sweet corn pancakes, often filled with cheese or meat.",
    ingredients: [
      "2 cups fresh corn kernels",
      "1/4 cup milk",
      "2 tbsp sugar",
      "1/4 tsp salt",
      "Butter for cooking",
      "Optional filling: cheese, shredded beef"
    ],
    instructions: [
      "Blend corn, milk, sugar, and salt to form a thick batter.",
      "Heat a skillet, add butter, pour batter, cook 3–4 minutes per side.",
      "Add filling if desired, fold, and serve."
    ]
  },
  {
    name: "Tequeños",
    diet: ["Vegetarian"],
    region: "Venezuela",
    calories: 250,
    protein: 6,
    fat: 15,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601051570176-9f5b77f0a5f9?auto=format&fit=crop&w=800&q=80",
    description: "Fried cheese sticks wrapped in dough, popular Venezuelan snack or appetizer.",
    ingredients: [
      "200g firm white cheese, cut into sticks",
      "1 cup flour",
      "1/4 cup butter",
      "1/4 cup water",
      "1/4 tsp salt",
      "Oil for frying"
    ],
    instructions: [
      "Mix flour, butter, water, and salt to make dough.",
      "Wrap dough around cheese sticks.",
      "Heat oil and fry until golden brown.",
      "Drain on paper towels and serve hot."
    ]
  },
  {
    name: "Hallacas",
    diet: ["Non-Vegetarian"],
    region: "Venezuela",
    calories: 450,
    protein: 20,
    fat: 20,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1601051580176-af5b77f0a5fa?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Christmas dish: corn dough filled with beef, pork, chicken, olives, and raisins, wrapped in plantain leaves and boiled.",
    ingredients: [
      "2 cups cornmeal",
      "1/2 cup lard or butter",
      "500g beef, pork, or chicken, cooked and shredded",
      "1/4 cup raisins",
      "1/4 cup olives",
      "1 tsp paprika",
      "Plantain leaves for wrapping"
    ],
    instructions: [
      "Prepare corn dough with cornmeal and lard.",
      "Mix meat with raisins, olives, and spices.",
      "Spread dough on plantain leaves, add filling, fold and wrap tightly.",
      "Boil wrapped hallacas 1–2 hours until cooked."
    ]
  },
  {
    name: "Quesillo",
    diet: ["Vegetarian"],
    region: "Venezuela",
    calories: 300,
    protein: 6,
    fat: 10,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1601051590176-bf5b77f0a5fb?auto=format&fit=crop&w=800&q=80",
    description: "Venezuelan flan dessert made with eggs, condensed milk, and caramel.",
    ingredients: [
      "1 cup sugar (for caramel)",
      "1 can sweetened condensed milk",
      "1 can evaporated milk",
      "4 eggs",
      "1 tsp vanilla extract"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Melt sugar in a pan to make caramel, pour into mold.",
      "Blend condensed milk, evaporated milk, eggs, and vanilla.",
      "Pour mixture over caramel, bake in a water bath 50–60 minutes until set.",
      "Cool, refrigerate, unmold and serve."
    ]
  }
],

"Colombia": [
  {
    name: "Arepas",
    diet: ["Vegetarian optional", "Gluten-Free"],
    region: "Colombia",
    calories: 250,
    protein: 6,
    fat: 5,
    carbs: 45,
    image: "https://images.unsplash.com/photo-1601051600176-cf5b77f0a5fc?auto=format&fit=crop&w=800&q=80",
    description: "Cornmeal flatbreads, staple Colombian food, often served with cheese, butter, or meat.",
    ingredients: [
      "2 cups pre-cooked cornmeal",
      "2 1/2 cups water",
      "1 tsp salt",
      "Optional: shredded cheese or meat for filling"
    ],
    instructions: [
      "Mix cornmeal, water, and salt to form a dough, let rest 5 minutes.",
      "Shape into round patties.",
      "Cook on a hot griddle or skillet 5–7 minutes per side until golden.",
      "Add fillings if desired, serve warm."
    ]
  },
  {
    name: "Bandeja Paisa",
    diet: ["Non-Vegetarian"],
    region: "Colombia",
    calories: 800,
    protein: 45,
    fat: 50,
    carbs: 60,
    image: "https://images.unsplash.com/photo-1601051610176-df5b77f0a5fd?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Colombian platter featuring beans, rice, ground meat, chicharrón, fried egg, plantain, and avocado.",
    ingredients: [
      "1 cup cooked red beans",
      "1 cup white rice, cooked",
      "200g ground beef",
      "100g chicharrón (fried pork belly)",
      "1 fried egg",
      "1 ripe plantain, sliced and fried",
      "Avocado slices"
    ],
    instructions: [
      "Cook beans with onions, garlic, and seasonings.",
      "Cook ground beef separately with spices.",
      "Fry egg and plantain.",
      "Arrange rice, beans, meat, chicharrón, egg, plantain, and avocado on a large plate.",
      "Serve as a hearty meal."
    ]
  },
  {
    name: "Ajiaco",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Colombia",
    calories: 400,
    protein: 15,
    fat: 10,
    carbs: 60,
    image: "https://images.unsplash.com/photo-1601051620176-ef5b77f0a5fe?auto=format&fit=crop&w=800&q=80",
    description: "Chicken and potato soup with corn, capers, and guasca herb, popular in Bogotá.",
    ingredients: [
      "500g chicken breast",
      "3 types of potatoes (creole, russet, and red), diced",
      "1 cup corn on the cob, cut into pieces",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "1 tsp guasca herb",
      "Salt and pepper"
    ],
    instructions: [
      "Boil chicken in water with onions and garlic until cooked, remove and shred.",
      "Add potatoes and corn, cook until tender.",
      "Return shredded chicken to pot, add guasca, salt, and pepper.",
      "Serve hot, optionally with capers, cream, and avocado slices."
    ]
  },
  {
    name: "Empanadas",
    diet: ["Non-Vegetarian"],
    region: "Colombia",
    calories: 200,
    protein: 5,
    fat: 10,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601051630176-ff5b77f0a5ff?auto=format&fit=crop&w=800&q=80",
    description: "Fried or baked pastry filled with beef, chicken, or cheese, a popular snack or appetizer.",
    ingredients: [
      "2 cups cornmeal",
      "1 cup water",
      "1 tsp salt",
      "Filling: cooked ground beef with onions, garlic, cumin, and salt",
      "Oil for frying"
    ],
    instructions: [
      "Prepare dough by mixing cornmeal, water, and salt.",
      "Roll small portions into discs.",
      "Place filling in center, fold and seal edges.",
      "Fry in hot oil until golden brown.",
      "Drain and serve warm."
    ]
  },
  {
    name: "Bocadillo con Queso",
    diet: ["Vegetarian"],
    region: "Colombia",
    calories: 250,
    protein: 4,
    fat: 5,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1601051640176-af5b77f0a600?auto=format&fit=crop&w=800&q=80",
    description: "Guava paste served with white cheese, a sweet and tangy Colombian dessert or snack.",
    ingredients: [
      "200g guava paste (bocadillo)",
      "100g white cheese (queso fresco)"
    ],
    instructions: [
      "Cut guava paste into slices.",
      "Slice cheese into similar-sized pieces.",
      "Serve together as a sweet and savory snack."
    ]
  },
  {
    name: "Posta Negra Cartagenera",
    diet: ["Non-Vegetarian"],
    region: "Colombia",
    calories: 450,
    protein: 30,
    fat: 25,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1601051650176-bf5b77f0a601?auto=format&fit=crop&w=800&q=80",
    description: "Cartagena-style slow-cooked beef in a sweet and spicy sauce made with cola and Worcestershire sauce.",
    ingredients: [
      "500g beef roast",
      "1 cup cola soda",
      "2 tbsp Worcestershire sauce",
      "2 cloves garlic, minced",
      "1 onion, chopped",
      "1 tbsp brown sugar",
      "Salt and pepper"
    ],
    instructions: [
      "Sear beef on all sides in a hot pan.",
      "In a pot, sauté onion and garlic, add cola, Worcestershire sauce, and brown sugar.",
      "Add beef, cover, simmer 1.5–2 hours until tender.",
      "Serve with rice or mashed potatoes."
    ]
  }
],

"North Sudan": [
  {
    name: "Ful Medames",
    diet: ["Vegan", "Gluten-Free"],
    region: "North Sudan",
    calories: 350,
    protein: 15,
    fat: 10,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1598511713660-5b42ecbfa0d1?auto=format&fit=crop&w=800&q=80",
    description: "Stewed fava beans seasoned with olive oil, lemon, garlic, and spices, eaten as a traditional breakfast.",
    ingredients: [
      "2 cups fava beans, soaked overnight",
      "2 cloves garlic, minced",
      "3 tbsp olive oil",
      "1 tbsp lemon juice",
      "Salt and pepper",
      "Optional: chopped tomatoes and parsley for garnish"
    ],
    instructions: [
      "Boil soaked fava beans until tender.",
      "Mash slightly, stir in garlic, olive oil, lemon juice, salt, and pepper.",
      "Garnish with tomatoes and parsley, serve warm."
    ]
  },
  {
    name: "Kisra",
    diet: ["Vegan", "Gluten-Free"],
    region: "North Sudan",
    calories: 150,
    protein: 4,
    fat: 1,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1598511723661-5b42ecbfa0d2?auto=format&fit=crop&w=800&q=80",
    description: "Thin fermented flatbread made from sorghum flour, staple food in Sudan.",
    ingredients: [
      "2 cups sorghum flour",
      "1 cup water",
      "Pinch of salt"
    ],
    instructions: [
      "Mix sorghum flour, water, and salt to form a thin batter.",
      "Let ferment 12–24 hours.",
      "Pour a thin layer on a hot non-stick pan, cook 1–2 minutes per side.",
      "Serve with stews or dips."
    ]
  },
  {
    name: "Tagine (Sudanese style)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "North Sudan",
    calories: 400,
    protein: 30,
    fat: 20,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1598511733662-5b42ecbfa0d3?auto=format&fit=crop&w=800&q=80",
    description: "Slow-cooked meat and vegetable stew seasoned with traditional Sudanese spices.",
    ingredients: [
      "500g lamb or beef chunks",
      "2 onions, chopped",
      "2 tomatoes, chopped",
      "2 cloves garlic, minced",
      "1 tsp ground coriander",
      "1 tsp cumin",
      "2 tbsp vegetable oil",
      "Salt and pepper"
    ],
    instructions: [
      "Heat oil, sauté onions and garlic until soft.",
      "Add meat and brown on all sides.",
      "Add tomatoes, coriander, cumin, salt, and pepper, cover with water.",
      "Simmer 1–2 hours until meat is tender.",
      "Serve hot with kisra or rice."
    ]
  },
  {
    name: "Goraasa",
    diet: ["Vegan", "Gluten-Free"],
    region: "North Sudan",
    calories: 200,
    protein: 5,
    fat: 2,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1598511743663-5b42ecbfa0d4?auto=format&fit=crop&w=800&q=80",
    description: "Sudanese flatbread, thicker than kisra, often used to scoop up stews or sauces.",
    ingredients: [
      "2 cups wheat or sorghum flour",
      "1 cup water",
      "Pinch of salt"
    ],
    instructions: [
      "Mix flour, water, and salt to form smooth dough.",
      "Let rest 30 minutes.",
      "Cook on a hot griddle 2–3 minutes per side until golden.",
      "Serve with stews or dips."
    ]
  },
  {
    name: "Asida",
    diet: ["Vegan", "Gluten-Free"],
    region: "North Sudan",
    calories: 300,
    protein: 6,
    fat: 5,
    carbs: 60,
    image: "https://images.unsplash.com/photo-1598511753664-5b42ecbfa0d5?auto=format&fit=crop&w=800&q=80",
    description: "Soft dough made from sorghum or wheat flour, served with honey, butter, or stew.",
    ingredients: [
      "2 cups sorghum or wheat flour",
      "2 cups water",
      "Pinch of salt",
      "Honey or butter for serving"
    ],
    instructions: [
      "Boil water with salt.",
      "Gradually stir in flour, mixing until smooth and thick.",
      "Cook 5–10 minutes, stirring continuously.",
      "Shape into a mound and serve with honey, butter, or stew."
    ]
  },
  {
    name: "Salata Aswad (Sudanese Eggplant Salad)",
    diet: ["Vegan", "Gluten-Free"],
    region: "North Sudan",
    calories: 150,
    protein: 3,
    fat: 10,
    carbs: 12,
    image: "https://images.unsplash.com/photo-1598511763665-5b42ecbfa0d6?auto=format&fit=crop&w=800&q=80",
    description: "Smoky eggplant salad with onions, tomatoes, garlic, and lemon juice, served cold.",
    ingredients: [
      "2 medium eggplants",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "2 cloves garlic, minced",
      "2 tbsp olive oil",
      "1 tbsp lemon juice",
      "Salt and pepper"
    ],
    instructions: [
      "Roast eggplants until skin is charred and flesh soft.",
      "Peel and mash eggplants, mix with onion, tomatoes, garlic, olive oil, lemon juice, salt, and pepper.",
      "Chill before serving."
    ]
  }
],

"South Sudan": [
  {
    name: "Kisra with Mullah",
    diet: ["Non-Vegetarian optional", "Gluten-Free"],
    region: "South Sudan",
    calories: 400,
    protein: 20,
    fat: 15,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1598511773666-5b42ecbfa0d7?auto=format&fit=crop&w=800&q=80",
    description: "Sorghum flatbread (kisra) served with a stew of vegetables, meat, or fish called mullah.",
    ingredients: [
      "2 cups sorghum flour",
      "2 1/2 cups water",
      "1/2 tsp salt",
      "Stew: 300g beef or chicken, chopped",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "1 tsp ground chili",
      "2 tbsp vegetable oil",
      "Salt and pepper"
    ],
    instructions: [
      "Prepare kisra: mix sorghum flour, water, and salt; ferment 12–24 hours.",
      "Cook kisra on a hot non-stick pan, 1–2 minutes per side.",
      "For mullah: sauté onions, add meat and tomatoes, cook 30–40 minutes until tender, season with chili, salt, and pepper.",
      "Serve kisra with mullah."
    ]
  },
  {
    name: "Ful Medames",
    diet: ["Vegan", "Gluten-Free"],
    region: "South Sudan",
    calories: 350,
    protein: 15,
    fat: 10,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1598511783667-5b42ecbfa0d8?auto=format&fit=crop&w=800&q=80",
    description: "Stewed fava beans seasoned with garlic, olive oil, and lemon, eaten for breakfast or lunch.",
    ingredients: [
      "2 cups fava beans, soaked overnight",
      "2 cloves garlic, minced",
      "3 tbsp olive oil",
      "1 tbsp lemon juice",
      "Salt and pepper",
      "Optional: chopped onions or tomatoes for garnish"
    ],
    instructions: [
      "Boil soaked fava beans until tender.",
      "Mash lightly, stir in garlic, olive oil, lemon juice, salt, and pepper.",
      "Garnish with onions or tomatoes, serve warm."
    ]
  },
  {
    name: "Asida",
    diet: ["Vegan", "Gluten-Free"],
    region: "South Sudan",
    calories: 300,
    protein: 6,
    fat: 5,
    carbs: 60,
    image: "https://images.unsplash.com/photo-1598511793668-5b42ecbfa0d9?auto=format&fit=crop&w=800&q=80",
    description: "Thick porridge made from sorghum or millet flour, eaten with stew or honey.",
    ingredients: [
      "2 cups sorghum or millet flour",
      "2 cups water",
      "Pinch of salt",
      "Optional: honey or butter for serving"
    ],
    instructions: [
      "Boil water with salt.",
      "Gradually stir in flour, mixing until smooth and thick.",
      "Cook 5–10 minutes, stirring constantly.",
      "Shape into a mound and serve with honey, butter, or stew."
    ]
  },
  {
    name: "Kebbeh (South Sudanese style)",
    diet: ["Non-Vegetarian"],
    region: "South Sudan",
    calories: 350,
    protein: 18,
    fat: 15,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1598511803669-5b42ecbfa0da?auto=format&fit=crop&w=800&q=80",
    description: "Meat-filled dumplings made with bulgur or sorghum, spiced and sometimes fried or baked.",
    ingredients: [
      "1 cup bulgur or sorghum flour",
      "250g minced beef or lamb",
      "1 onion, finely chopped",
      "1 tsp allspice",
      "Salt and pepper",
      "Oil for frying (optional)"
    ],
    instructions: [
      "Soak bulgur, mix with water and salt to make dough.",
      "Mix meat with onions, allspice, salt, and pepper for filling.",
      "Shape dough into small balls, fill with meat mixture, seal.",
      "Fry or bake until golden, serve hot."
    ]
  },
  {
    name: "Bamia (Okra Stew)",
    diet: ["Non-Vegetarian optional", "Gluten-Free"],
    region: "South Sudan",
    calories: 300,
    protein: 15,
    fat: 10,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1598511813670-5b42ecbfa0db?auto=format&fit=crop&w=800&q=80",
    description: "Okra stew cooked with meat, tomatoes, and spices, eaten with flatbread or rice.",
    ingredients: [
      "300g okra, sliced",
      "200g beef or lamb, chopped",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "2 cloves garlic, minced",
      "2 tbsp vegetable oil",
      "Salt, pepper, and chili to taste"
    ],
    instructions: [
      "Sauté onions and garlic in oil.",
      "Add meat, brown, then add tomatoes and spices.",
      "Add okra, simmer 20–30 minutes until cooked.",
      "Serve with flatbread or rice."
    ]
  },
  {
    name: "Tamia (Sudanese/South Sudanese Falafel)",
    diet: ["Vegan", "Gluten-Free"],
    region: "South Sudan",
    calories: 200,
    protein: 8,
    fat: 8,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1598511823671-5b42ecbfa0dc?auto=format&fit=crop&w=800&q=80",
    description: "Deep-fried patties made from ground fava beans, herbs, and spices.",
    ingredients: [
      "2 cups fava beans, soaked overnight",
      "1 onion, chopped",
      "2 cloves garlic",
      "1 tsp cumin",
      "Salt and pepper",
      "Oil for frying"
    ],
    instructions: [
      "Blend soaked fava beans with onion, garlic, cumin, salt, and pepper.",
      "Form mixture into small patties.",
      "Fry in hot oil until golden brown.",
      "Serve with tahini or yogurt dip."
    ]
  }
],

"Syria": [
  {
    name: "Kibbeh",
    diet: ["Non-Vegetarian"],
    region: "Syria",
    calories: 350,
    protein: 20,
    fat: 15,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1600891965070-8b7c27d1c180?auto=format&fit=crop&w=800&q=80",
    description: "Ground meat and bulgur wheat mixture, shaped into balls or patties, often fried or baked.",
    ingredients: [
      "1 cup bulgur wheat",
      "250g minced lamb or beef",
      "1 onion, finely chopped",
      "1 tsp allspice",
      "Salt and pepper",
      "Oil for frying"
    ],
    instructions: [
      "Soak bulgur in water, squeeze excess water.",
      "Mix bulgur with minced meat, onion, allspice, salt, and pepper.",
      "Shape into balls or patties and fry until golden brown.",
      "Serve hot with yogurt or salad."
    ]
  },
  {
    name: "Fattoush",
    diet: ["Vegan"],
    region: "Syria",
    calories: 200,
    protein: 4,
    fat: 10,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1600891965071-9b7c27d1c181?auto=format&fit=crop&w=800&q=80",
    description: "Fresh vegetable salad with toasted or fried pieces of pita bread and tangy sumac dressing.",
    ingredients: [
      "2 cups chopped lettuce",
      "1 cucumber, diced",
      "2 tomatoes, diced",
      "1/2 red onion, sliced",
      "1/2 cup chopped parsley",
      "2 pieces pita bread, toasted or fried",
      "2 tbsp olive oil",
      "1 tbsp lemon juice",
      "1 tsp sumac",
      "Salt and pepper"
    ],
    instructions: [
      "Mix vegetables and parsley in a large bowl.",
      "Add olive oil, lemon juice, sumac, salt, and pepper, toss well.",
      "Break toasted pita into pieces, sprinkle on top and serve immediately."
    ]
  },
  {
    name: "Muhammara",
    diet: ["Vegan", "Gluten-Free"],
    region: "Syria",
    calories: 180,
    protein: 4,
    fat: 14,
    carbs: 12,
    image: "https://images.unsplash.com/photo-1600891965072-8c7c27d1c182?auto=format&fit=crop&w=800&q=80",
    description: "Spicy red pepper and walnut dip, commonly served as a mezze.",
    ingredients: [
      "2 roasted red peppers, peeled",
      "1/2 cup walnuts",
      "2 tbsp olive oil",
      "1 tbsp pomegranate molasses",
      "1 clove garlic",
      "1 tsp cumin",
      "Salt and pepper"
    ],
    instructions: [
      "Blend all ingredients in a food processor until smooth.",
      "Adjust seasoning, drizzle with olive oil before serving.",
      "Serve with bread or fresh vegetables."
    ]
  },
  {
    name: "Shawarma (Chicken or Beef)",
    diet: ["Non-Vegetarian"],
    region: "Syria",
    calories: 400,
    protein: 25,
    fat: 20,
    carbs: 35,
    image: "https://images.unsplash.com/photo-1600891965073-9d7c27d1c183?auto=format&fit=crop&w=800&q=80",
    description: "Marinated meat cooked on a vertical rotisserie, thinly sliced and served in pita bread or plate.",
    ingredients: [
      "500g chicken or beef, thinly sliced",
      "2 tbsp yogurt",
      "2 tbsp olive oil",
      "1 tbsp vinegar",
      "1 tsp cumin",
      "1 tsp paprika",
      "Salt and pepper",
      "Pita bread and vegetables for serving"
    ],
    instructions: [
      "Marinate meat with yogurt, olive oil, vinegar, spices, salt, and pepper for at least 2 hours.",
      "Cook on a grill or skillet until fully cooked.",
      "Serve in pita bread with vegetables or on a plate."
    ]
  },
  {
    name: "Baklava",
    diet: ["Vegetarian"],
    region: "Syria",
    calories: 250,
    protein: 4,
    fat: 15,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1600891965074-8e7c27d1c184?auto=format&fit=crop&w=800&q=80",
    description: "Layered pastry with nuts, sweetened with syrup or honey, a classic Middle Eastern dessert.",
    ingredients: [
      "8 sheets phyllo dough",
      "1/2 cup melted butter",
      "1 cup chopped walnuts or pistachios",
      "1/4 cup sugar",
      "1/2 tsp cinnamon",
      "1/3 cup honey or syrup"
    ],
    instructions: [
      "Layer phyllo sheets, brushing each with butter, sprinkle nuts, sugar, and cinnamon between layers.",
      "Bake at 180°C (350°F) for 25–30 minutes until golden.",
      "Pour honey or syrup over hot baklava, let cool, then cut and serve."
    ]
  },
  {
    name: "Manakish Zaatar",
    diet: ["Vegetarian"],
    region: "Syria",
    calories: 220,
    protein: 6,
    fat: 10,
    carbs: 28,
    image: "https://images.unsplash.com/photo-1600891965075-9f7c27d1c185?auto=format&fit=crop&w=800&q=80",
    description: "Flatbread topped with zaatar (thyme, sesame, sumac) and olive oil, popular Syrian breakfast.",
    ingredients: [
      "1 cup all-purpose flour",
      "1/2 cup water",
      "1/2 tsp salt",
      "2 tbsp olive oil",
      "2 tbsp zaatar spice mix"
    ],
    instructions: [
      "Prepare dough by mixing flour, water, and salt, knead and rest 30 minutes.",
      "Roll into small rounds, brush with olive oil, sprinkle zaatar on top.",
      "Bake at 200°C (400°F) for 8–10 minutes until golden.",
      "Serve warm."
    ]
  }
],

"Iraq": [
  {
    name: "Masgouf",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Iraq",
    calories: 450,
    protein: 35,
    fat: 20,
    carbs: 15,
    image: "https://images.unsplash.com/photo-1600891965076-8c7c27d1c186?auto=format&fit=crop&w=800&q=80",
    description: "Grilled river fish, traditionally seasoned with olive oil, tamarind, and spices.",
    ingredients: [
      "1 whole river fish, cleaned",
      "2 tbsp olive oil",
      "1 tsp turmeric",
      "1 tsp paprika",
      "Salt and pepper",
      "Optional: tamarind paste or lemon juice"
    ],
    instructions: [
      "Score the fish, rub with olive oil and spices.",
      "Grill over charcoal or oven until cooked through, about 15–20 minutes.",
      "Serve hot with lemon or tamarind sauce."
    ]
  },
  {
    name: "Dolma",
    diet: ["Non-Vegetarian optional"],
    region: "Iraq",
    calories: 300,
    protein: 12,
    fat: 15,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1600891965077-9c7c27d1c187?auto=format&fit=crop&w=800&q=80",
    description: "Vegetables (like grape leaves, peppers, zucchini) stuffed with rice, herbs, and sometimes meat.",
    ingredients: [
      "10 grape leaves",
      "1 cup rice",
      "200g minced lamb or beef (optional)",
      "1 onion, chopped",
      "1 tsp cinnamon",
      "1/2 tsp allspice",
      "Salt and pepper",
      "2 tbsp olive oil"
    ],
    instructions: [
      "Mix rice with onion, spices, and meat if using.",
      "Stuff grape leaves or vegetables with the mixture, fold tightly.",
      "Place in a pot, drizzle with olive oil, add water, simmer 40–50 minutes.",
      "Serve warm."
    ]
  },
  {
    name: "Quzi",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Iraq",
    calories: 600,
    protein: 40,
    fat: 30,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1600891965078-8d7c27d1c188?auto=format&fit=crop&w=800&q=80",
    description: "Slow-roasted lamb with rice, nuts, and spices, served at special occasions.",
    ingredients: [
      "1 whole lamb leg or shoulder",
      "2 cups basmati rice",
      "1/2 cup slivered almonds",
      "1/2 cup pine nuts",
      "2 onions, chopped",
      "1 tsp cinnamon",
      "1 tsp cumin",
      "Salt and pepper",
      "2 tbsp vegetable oil"
    ],
    instructions: [
      "Roast lamb in oven or over coals until tender.",
      "Cook rice separately with sautéed onions, spices, and nuts.",
      "Serve lamb over rice, drizzle with pan juices."
    ]
  },
  {
    name: "Tashreeb",
    diet: ["Non-Vegetarian optional"],
    region: "Iraq",
    calories: 400,
    protein: 20,
    fat: 15,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1600891965079-9e7c27d1c189?auto=format&fit=crop&w=800&q=80",
    description: "Bread and meat stew, soaked with broth and spices, comforting Iraqi dish.",
    ingredients: [
      "300g chicken or lamb, chopped",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "1 tsp cumin",
      "Salt and pepper",
      "4 pieces of flatbread, torn",
      "4 cups meat or vegetable broth"
    ],
    instructions: [
      "Cook meat with onions, tomatoes, and spices in broth until tender.",
      "Place torn flatbread in bowls, pour hot stew over bread to soak.",
      "Serve immediately."
    ]
  },
  {
    name: "Kleicha",
    diet: ["Vegetarian"],
    region: "Iraq",
    calories: 200,
    protein: 3,
    fat: 10,
    carbs: 25,
    image: "https://images.unsplash.com/photo-1600891965080-8f7c27d1c190?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Iraqi cookies filled with dates, nuts, or spices, served during holidays.",
    ingredients: [
      "2 cups all-purpose flour",
      "1/2 cup butter",
      "1/4 cup sugar",
      "1/4 cup water",
      "Date paste or ground nuts for filling",
      "1 tsp cinnamon"
    ],
    instructions: [
      "Prepare dough with flour, butter, sugar, and water, chill 30 minutes.",
      "Roll dough, cut into small rounds, place filling inside, fold and seal.",
      "Bake at 180°C (350°F) for 15–20 minutes until golden.",
      "Cool and serve."
    ]
  },
  {
    name: "Samak Masgouf Style",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Iraq",
    calories: 400,
    protein: 30,
    fat: 15,
    carbs: 10,
    image: "https://images.unsplash.com/photo-1600891965081-9f7c27d1c191?auto=format&fit=crop&w=800&q=80",
    description: "Iraqi-style grilled fish with tamarind, lemon, and traditional spices.",
    ingredients: [
      "1 whole fish, cleaned",
      "2 tbsp olive oil",
      "1 tbsp tamarind paste",
      "1 tsp turmeric",
      "1 tsp paprika",
      "Salt and pepper"
    ],
    instructions: [
      "Score fish, coat with olive oil, tamarind, and spices.",
      "Grill or bake until cooked through and golden.",
      "Serve hot with rice or salad."
    ]
  }
],

"Morocco": [
  {
    name: "Couscous",
    diet: ["Vegetarian optional"],
    region: "Morocco",
    calories: 400,
    protein: 15,
    fat: 10,
    carbs: 70,
    image: "https://images.unsplash.com/photo-1600891965082-8b7c27d1c192?auto=format&fit=crop&w=800&q=80",
    description: "Steamed semolina grains served with vegetables and sometimes meat, a staple Moroccan dish.",
    ingredients: [
      "1 cup couscous",
      "1 cup vegetable broth",
      "1 carrot, diced",
      "1 zucchini, diced",
      "1/2 onion, chopped",
      "2 tbsp olive oil",
      "Salt and pepper"
    ],
    instructions: [
      "Steam or soak couscous in hot vegetable broth for 5–10 minutes.",
      "Sauté vegetables in olive oil until tender, season with salt and pepper.",
      "Mix vegetables with couscous and serve warm."
    ]
  },
  {
    name: "Tagine (Chicken with Preserved Lemon and Olives)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Morocco",
    calories: 500,
    protein: 35,
    fat: 20,
    carbs: 40,
    image: "https://images.unsplash.com/photo-1600891965083-9b7c27d1c193?auto=format&fit=crop&w=800&q=80",
    description: "Slow-cooked chicken stew with preserved lemons, olives, and Moroccan spices.",
    ingredients: [
      "500g chicken pieces",
      "1 preserved lemon, sliced",
      "1/2 cup green olives",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "1 tsp ginger",
      "1 tsp turmeric",
      "2 tbsp olive oil",
      "Salt and pepper"
    ],
    instructions: [
      "Heat olive oil in a tagine or pot, sauté onions and garlic.",
      "Add chicken, spices, preserved lemon, and olives.",
      "Cover and simmer 45–60 minutes until chicken is tender.",
      "Serve hot with couscous or bread."
    ]
  },
  {
    name: "Harira",
    diet: ["Vegetarian optional"],
    region: "Morocco",
    calories: 350,
    protein: 12,
    fat: 10,
    carbs: 50,
    image: "https://images.unsplash.com/photo-1600891965084-8c7c27d1c194?auto=format&fit=crop&w=800&q=80",
    description: "Traditional Moroccan soup with lentils, chickpeas, tomatoes, and herbs, often served during Ramadan.",
    ingredients: [
      "1/2 cup lentils",
      "1/2 cup chickpeas, soaked",
      "2 tomatoes, chopped",
      "1 onion, chopped",
      "1 tsp ginger",
      "1 tsp cinnamon",
      "2 tbsp olive oil",
      "Salt and pepper",
      "Fresh parsley and cilantro, chopped"
    ],
    instructions: [
      "Heat olive oil, sauté onions, ginger, and spices.",
      "Add tomatoes, lentils, chickpeas, and water, simmer 45 minutes.",
      "Add chopped parsley and cilantro, cook 5 more minutes.",
      "Serve hot."
    ]
  },
  {
    name: "Briouats",
    diet: ["Non-Vegetarian optional"],
    region: "Morocco",
    calories: 200,
    protein: 5,
    fat: 10,
    carbs: 20,
    image: "https://images.unsplash.com/photo-1600891965085-9d7c27d1c195?auto=format&fit=crop&w=800&q=80",
    description: "Small triangular pastries filled with meat, cheese, or vegetables, fried or baked.",
    ingredients: [
      "10 sheets phyllo dough",
      "200g minced beef or chicken",
      "1 onion, chopped",
      "1 tsp cinnamon",
      "Salt and pepper",
      "Oil for frying"
    ],
    instructions: [
      "Cook minced meat with onion, cinnamon, salt, and pepper until done.",
      "Cut phyllo dough into strips, place filling, fold into triangles.",
      "Fry in hot oil until golden, drain, and serve warm."
    ]
  },
  {
    name: "Zaalouk",
    diet: ["Vegan", "Gluten-Free"],
    region: "Morocco",
    calories: 150,
    protein: 3,
    fat: 10,
    carbs: 12,
    image: "https://images.unsplash.com/photo-1600891965086-8e7c27d1c196?auto=format&fit=crop&w=800&q=80",
    description: "Cooked eggplant and tomato salad seasoned with garlic, paprika, and olive oil, served as a dip or side.",
    ingredients: [
      "2 eggplants",
      "3 tomatoes, chopped",
      "2 cloves garlic, minced",
      "2 tbsp olive oil",
      "1 tsp paprika",
      "Salt and pepper",
      "1 tsp lemon juice"
    ],
    instructions: [
      "Roast or sauté eggplants until soft, peel and mash.",
      "Cook mashed eggplant with tomatoes, garlic, olive oil, paprika, salt, and pepper 10–15 minutes.",
      "Add lemon juice, mix, and serve warm or cold."
    ]
  },
  {
    name: "Chebakia",
    diet: ["Vegetarian"],
    region: "Morocco",
    calories: 250,
    protein: 4,
    fat: 12,
    carbs: 30,
    image: "https://images.unsplash.com/photo-1600891965087-9f7c27d1c197?auto=format&fit=crop&w=800&q=80",
    description: "Sweet fried Moroccan cookies coated with honey and sesame seeds, often served during Ramadan.",
    ingredients: [
      "2 cups all-purpose flour",
      "1/2 tsp cinnamon",
      "1/4 tsp anise seeds",
      "1/4 cup butter",
      "1/2 cup orange blossom water",
      "Honey and sesame seeds for coating"
    ],
    instructions: [
      "Mix flour, cinnamon, anise, butter, and orange blossom water to form dough.",
      "Roll and shape dough into traditional flower shapes.",
      "Fry in hot oil until golden, drain.",
      "Dip in honey and sprinkle with sesame seeds, serve."
    ]
  }
],

"Kazakhstan": [
  {
    name: "Beshbarmak",
    diet: ["Non-Vegetarian"],
    region: "Kazakhstan",
    calories: 550,
    protein: 40,
    fat: 25,
    carbs: 45,
    image: "/assets/images/bamrak.jpg",
    description: "Traditional Kazakh dish of boiled meat served over flat noodles, often with onion sauce.",
    ingredients: [
      "500g beef, lamb, or horse meat",
      "2 cups flour",
      "1/2 tsp salt",
      "1 onion, thinly sliced",
      "Water for boiling",
      "Salt and pepper"
    ],
    instructions: [
      "Boil meat with salt until tender, reserve broth.",
      "Make dough with flour and salt, roll into flat noodles, boil in water until cooked.",
      "Slice meat, place over noodles, pour some broth, top with onions.",
      "Serve hot."
    ]
  },
  {
    name: "Kazy (Horse Sausage)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Kazakhstan",
    calories: 300,
    protein: 25,
    fat: 20,
    carbs: 0,
    image: "/assets/images/kazy.jpg",
    description: "Traditional sausage made from horse meat, typically served sliced or in soups.",
    ingredients: [
      "500g horse meat (fat and lean mixed)",
      "2 tsp salt",
      "1 tsp black pepper",
      "Sausage casings"
    ],
    instructions: [
      "Grind meat with fat, mix with salt and pepper.",
      "Stuff mixture into casings tightly.",
      "Boil or smoke the sausage, slice and serve cold or in dishes."
    ]
  },
  {
    name: "Shubat (Fermented Camel Milk)",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Kazakhstan",
    calories: 120,
    protein: 3,
    fat: 6,
    carbs: 10,
    image: "/assets/images/shubat.jpg",
    description: "Fermented camel milk drink, traditional in Kazakh culture.",
    ingredients: [
      "1 liter camel milk",
      "1 tbsp starter culture or previous batch of shubat"
    ],
    instructions: [
      "Pour milk into a clean container.",
      "Add starter culture, stir well.",
      "Cover and let ferment at room temperature 24–48 hours until slightly sour.",
      "Serve chilled."
    ]
  },
  {
    name: "Baursaki",
    diet: ["Vegetarian"],
    region: "Kazakhstan",
    calories: 150,
    protein: 3,
    fat: 8,
    carbs: 18,
    image: "/assets/images/bausaki.jpg",
    description: "Deep-fried dough pieces, fluffy and slightly sweet, commonly eaten with tea.",
    ingredients: [
      "2 cups all-purpose flour",
      "1 tsp yeast",
      "1/2 cup warm milk",
      "1 tbsp sugar",
      "1/4 tsp salt",
      "Oil for frying"
    ],
    instructions: [
      "Mix flour, yeast, sugar, salt, and milk to form dough, let rise 1 hour.",
      "Roll dough, cut into small pieces.",
      "Fry in hot oil until golden brown.",
      "Drain and serve warm."
    ]
  },
  {
    name: "Kuurdak",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Kazakhstan",
    calories: 450,
    protein: 35,
    fat: 25,
    carbs: 10,
    image: "/assets/images/kuurdak.jpg",
    description: "Fried meat and onions dish, often made with mutton, beef, or liver.",
    ingredients: [
      "500g meat (mutton or beef), chopped",
      "2 onions, sliced",
      "2 tbsp vegetable oil",
      "Salt and pepper"
    ],
    instructions: [
      "Heat oil in a pan, sauté onions until golden.",
      "Add meat, fry until cooked and browned.",
      "Season with salt and pepper, serve hot."
    ]
  },
  {
    name: "Kumis (Fermented Mare’s Milk)",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Kazakhstan",
    calories: 110,
    protein: 3,
    fat: 5,
    carbs: 10,
    image: "/assets/images/kumis.jpg",
    description: "Slightly alcoholic fermented mare’s milk drink, traditional in Kazakh nomadic culture.",
    ingredients: [
      "1 liter mare’s milk",
      "1 tbsp starter culture or previous batch of kumis"
    ],
    instructions: [
      "Pour mare’s milk into a clean container.",
      "Add starter culture, stir well.",
      "Cover and ferment at room temperature for 24–48 hours.",
      "Serve chilled."
    ]
  }
],

"Tajikistan": [
  {
    name: "Plov (Osh)",
    diet: ["Non-Vegetarian"],
    region: "Tajikistan",
    calories: 500,
    protein: 25,
    fat: 20,
    carbs: 60,
    image: "/assets/images/plove.jpg",
    description: "Tajik version of pilaf with rice, meat, carrots, and onions, a national staple.",
    ingredients: [
      "2 cups rice",
      "300g lamb or beef, chopped",
      "2 carrots, julienned",
      "1 onion, chopped",
      "3 tbsp vegetable oil",
      "1 tsp cumin",
      "Salt and pepper",
      "Water"
    ],
    instructions: [
      "Heat oil in a pot, sauté onions until golden.",
      "Add meat and cook until browned.",
      "Add carrots, stir for a few minutes, then add rice and water.",
      "Season with cumin, salt, and pepper, cover and cook until rice is done.",
      "Serve hot."
    ]
  },
  {
    name: "Qurutob",
    diet: ["Vegetarian optional"],
    region: "Tajikistan",
    calories: 350,
    protein: 12,
    fat: 15,
    carbs: 40,
    image: "/assets/images/qurt.jpg",
    description: "Bread salad soaked in a yogurt-based sauce with onions and herbs.",
    ingredients: [
      "2 flatbreads, torn into pieces",
      "2 cups yogurt",
      "1 onion, thinly sliced",
      "1 tsp salt",
      "1 tbsp vegetable oil",
      "Fresh herbs (cilantro or dill)"
    ],
    instructions: [
      "Mix yogurt with salt and a bit of water to make a thin sauce.",
      "Pour sauce over torn bread in a large dish.",
      "Top with sautéed onions in oil and sprinkle with fresh herbs.",
      "Serve immediately."
    ]
  },
  {
    name: "Sambusa",
    diet: ["Non-Vegetarian optional"],
    region: "Tajikistan",
    calories: 200,
    protein: 6,
    fat: 10,
    carbs: 20,
    image: "/assets/images/sambusa.jpg",
    description: "Pastry pockets filled with meat, onions, and spices, similar to samosas.",
    ingredients: [
      "10 sheets phyllo or pastry dough",
      "200g minced beef or lamb",
      "1 onion, chopped",
      "1 tsp cumin",
      "Salt and pepper",
      "Oil for frying"
    ],
    instructions: [
      "Cook minced meat with onion, cumin, salt, and pepper until done.",
      "Place filling on dough sheets, fold into triangles and seal.",
      "Fry in hot oil until golden brown, drain and serve."
    ]
  },
  {
    name: "Shurbo",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Tajikistan",
    calories: 400,
    protein: 25,
    fat: 15,
    carbs: 35,
    image: "/assets/images/shurbo.jpg",
    description: "Hearty Tajik meat and vegetable soup, often served with bread.",
    ingredients: [
      "300g lamb or beef, chopped",
      "1 onion, chopped",
      "2 carrots, diced",
      "2 potatoes, diced",
      "2 tbsp vegetable oil",
      "Salt, pepper, and cumin",
      "Water"
    ],
    instructions: [
      "Heat oil in a pot, sauté meat until browned.",
      "Add onions, carrots, and potatoes, cook 5 minutes.",
      "Add water and spices, simmer 40 minutes until meat and vegetables are tender.",
      "Serve hot."
    ]
  },
  {
    name: "Noni Tandoori",
    diet: ["Vegetarian"],
    region: "Tajikistan",
    calories: 150,
    protein: 4,
    fat: 5,
    carbs: 25,
    image: "/assets/images/noni.jpg",
    description: "Traditional Tajik flatbread baked in a tandoor or oven, often served with meals.",
    ingredients: [
      "2 cups all-purpose flour",
      "1/2 tsp salt",
      "1/2 cup water",
      "1 tsp yeast",
      "Sesame seeds (optional)"
    ],
    instructions: [
      "Mix flour, salt, yeast, and water to form dough, let rise 1 hour.",
      "Roll into rounds, sprinkle with sesame seeds if desired.",
      "Bake at 220°C (425°F) for 10–12 minutes until golden.",
      "Serve warm."
    ]
  },
  {
    name: "Baklava (Tajik Style)",
    diet: ["Vegetarian"],
    region: "Tajikistan",
    calories: 250,
    protein: 4,
    fat: 12,
    carbs: 30,
    image: "/assets/images/bak.jpg",
    description: "Layered pastry dessert with nuts and syrup, popular in Tajik celebrations.",
    ingredients: [
      "8 sheets phyllo dough",
      "1 cup chopped walnuts or pistachios",
      "1/4 cup sugar",
      "1/2 tsp cinnamon",
      "1/3 cup honey or syrup",
      "2 tbsp melted butter"
    ],
    instructions: [
      "Layer phyllo sheets, brushing with butter, sprinkle nut mixture and sugar between layers.",
      "Bake at 180°C (350°F) for 25–30 minutes until golden.",
      "Pour honey or syrup over hot baklava, let cool, cut, and serve."
    ]
  }
],

"Turkmenistan": [
  {
    name: "Ichlekli",
    diet: ["Non-Vegetarian"],
    region: "Turkmenistan",
    calories: 450,
    protein: 25,
    fat: 20,
    carbs: 45,
    image: "/assets/images/ich.jpg",
    description: "Traditional meat pie with dough filled with minced lamb or beef and onions.",
    ingredients: [
      "2 cups all-purpose flour",
      "1/2 cup water",
      "1/2 tsp salt",
      "300g minced lamb or beef",
      "1 onion, chopped",
      "Salt and pepper",
      "1 tbsp vegetable oil"
    ],
    instructions: [
      "Prepare dough with flour, water, and salt, let rest 30 minutes.",
      "Mix minced meat with onion, salt, and pepper.",
      "Roll dough into circles, place filling in center, fold edges and seal.",
      "Bake at 200°C (400°F) for 25–30 minutes until golden."
    ]
  },
  {
    name: "Shorpa",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Turkmenistan",
    calories: 400,
    protein: 25,
    fat: 15,
    carbs: 30,
    image: "/assets/images/shorpa.jpg",
    description: "Hearty meat and vegetable soup, popular in Turkmen households.",
    ingredients: [
      "300g lamb or beef, chopped",
      "1 onion, chopped",
      "2 carrots, diced",
      "2 potatoes, diced",
      "2 tbsp vegetable oil",
      "Salt, pepper, cumin",
      "Water"
    ],
    instructions: [
      "Heat oil in a pot, sauté meat until browned.",
      "Add vegetables and cook 5–7 minutes.",
      "Add water and spices, simmer 40 minutes until tender.",
      "Serve hot."
    ]
  },
  {
    name: "Gutap",
    diet: ["Vegetarian optional"],
    region: "Turkmenistan",
    calories: 200,
    protein: 5,
    fat: 8,
    carbs: 25,
    image: "/assets/images/gutap.jpg",
    description: "Thin flatbread stuffed with herbs, pumpkin, or meat, pan-fried and served as a snack or breakfast.",
    ingredients: [
      "2 cups flour",
      "1/2 cup water",
      "1/2 tsp salt",
      "1 cup finely chopped herbs or pumpkin (or minced meat)",
      "Oil for frying"
    ],
    instructions: [
      "Mix flour, water, and salt to form dough, let rest 30 minutes.",
      "Roll dough thin, place filling on half, fold and seal.",
      "Pan-fry in oil until golden on both sides.",
      "Serve warm."
    ]
  },
  {
    name: "Kuyrdak",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Turkmenistan",
    calories: 450,
    protein: 35,
    fat: 25,
    carbs: 10,
    image: "/assets/images/kuyd.jpg",
    description: "Fried meat dish with onions and spices, a traditional main course.",
    ingredients: [
      "500g lamb or beef, chopped",
      "2 onions, sliced",
      "2 tbsp vegetable oil",
      "Salt, pepper, cumin"
    ],
    instructions: [
      "Heat oil in a pan, sauté onions until golden.",
      "Add meat, fry until cooked and browned.",
      "Season with salt, pepper, and cumin, serve hot."
    ]
  },
  {
    name: "Chorek",
    diet: ["Vegetarian"],
    region: "Turkmenistan",
    calories: 150,
    protein: 4,
    fat: 5,
    carbs: 25,
    image: "/assets/images/chorek.jpg",
    description: "Traditional Turkmen round bread, often baked in a clay oven, served with meals.",
    ingredients: [
      "2 cups all-purpose flour",
      "1/2 cup water",
      "1/2 tsp salt",
      "1 tsp yeast",
      "Sesame seeds (optional)"
    ],
    instructions: [
      "Mix flour, water, salt, and yeast to form dough, let rise 1 hour.",
      "Shape into round breads, sprinkle with sesame seeds if desired.",
      "Bake at 200°C (400°F) for 15–20 minutes until golden.",
      "Serve warm."
    ]
  },
  {
    name: "Pakhlava (Turkmen Style)",
    diet: ["Vegetarian"],
    region: "Turkmenistan",
    calories: 250,
    protein: 4,
    fat: 12,
    carbs: 30,
    image: "/assets/images/paklava.jpg",
    description: "Layered pastry dessert with nuts and syrup, similar to baklava, served on special occasions.",
    ingredients: [
      "8 sheets phyllo dough",
      "1 cup chopped walnuts or pistachios",
      "1/4 cup sugar",
      "1/2 tsp cinnamon",
      "1/3 cup honey or syrup",
      "2 tbsp melted butter"
    ],
    instructions: [
      "Layer phyllo sheets, brushing with butter, sprinkle nut mixture and sugar between layers.",
      "Bake at 180°C (350°F) for 25–30 minutes until golden.",
      "Pour honey or syrup over hot pakhlava, let cool, cut, and serve."
    ]
  }
],

"Kyrgyzstan": [
  {
    name: "Beshbarmak",
    diet: ["Non-Vegetarian"],
    region: "Kyrgyzstan",
    calories: 550,
    protein: 40,
    fat: 25,
    carbs: 45,
    image: "/assets/images/besh.jpg",
    description: "National dish of Kyrgyzstan, boiled meat served over flat noodles with onion sauce.",
    ingredients: [
      "500g beef, lamb, or horse meat",
      "2 cups flour",
      "1/2 tsp salt",
      "1 onion, thinly sliced",
      "Water for boiling",
      "Salt and pepper"
    ],
    instructions: [
      "Boil meat with salt until tender, reserving the broth.",
      "Prepare dough with flour and salt, roll into flat noodles, boil until cooked.",
      "Slice meat, place over noodles, pour some broth, top with onions.",
      "Serve hot."
    ]
  },
  {
    name: "Kuurdak",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Kyrgyzstan",
    calories: 450,
    protein: 35,
    fat: 25,
    carbs: 10,
    image: "/assets/images/kuur.jpg",
    description: "Fried meat with onions and sometimes potatoes, a traditional hearty dish.",
    ingredients: [
      "500g mutton or beef, chopped",
      "2 onions, sliced",
      "2 tbsp vegetable oil",
      "Salt and pepper"
    ],
    instructions: [
      "Heat oil in a pan, sauté onions until golden.",
      "Add meat, fry until cooked and browned.",
      "Season with salt and pepper, serve hot."
    ]
  },
  {
    name: "Laghman",
    diet: ["Non-Vegetarian optional"],
    region: "Kyrgyzstan",
    calories: 400,
    protein: 20,
    fat: 15,
    carbs: 50,
    image: "/assets/images/lagh.jpg",
    description: "Hand-pulled noodles served with stir-fried meat and vegetables in a savory sauce.",
    ingredients: [
      "200g hand-pulled noodles or spaghetti",
      "200g beef or lamb, sliced thin",
      "1 onion, sliced",
      "1 bell pepper, sliced",
      "2 carrots, julienned",
      "2 tbsp soy sauce",
      "2 tbsp vegetable oil"
    ],
    instructions: [
      "Boil noodles according to instructions.",
      "Heat oil, stir-fry meat until browned.",
      "Add vegetables and soy sauce, cook until tender.",
      "Serve sauce over noodles."
    ]
  },
  {
    name: "Samsa",
    diet: ["Non-Vegetarian optional"],
    region: "Kyrgyzstan",
    calories: 250,
    protein: 8,
    fat: 12,
    carbs: 25,
    image: "/assets/images/sams.jpg",
    description: "Baked pastry filled with minced meat, onions, and sometimes pumpkin.",
    ingredients: [
      "10 sheets phyllo or pastry dough",
      "200g minced lamb or beef",
      "1 onion, chopped",
      "Salt and pepper",
      "1 tbsp vegetable oil"
    ],
    instructions: [
      "Mix minced meat with onion, salt, and pepper.",
      "Place filling on dough squares, fold into triangles and seal edges.",
      "Bake at 200°C (400°F) for 20–25 minutes until golden.",
      "Serve warm."
    ]
  },
  {
    name: "Boorsok",
    diet: ["Vegetarian"],
    region: "Kyrgyzstan",
    calories: 150,
    protein: 3,
    fat: 8,
    carbs: 20,
    image: "/assets/images/boor.jpg",
    description: "Small deep-fried dough pieces, often eaten with tea or as a snack.",
    ingredients: [
      "2 cups flour",
      "1/2 tsp yeast",
      "1/2 cup warm water",
      "1 tbsp sugar",
      "1/4 tsp salt",
      "Oil for frying"
    ],
    instructions: [
      "Mix flour, yeast, sugar, salt, and water to make dough, let rise 1 hour.",
      "Roll dough and cut into small pieces.",
      "Fry in hot oil until golden brown.",
      "Drain and serve warm."
    ]
  },
  {
    name: "Kymyz",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Kyrgyzstan",
    calories: 110,
    protein: 3,
    fat: 5,
    carbs: 10,
    image: "/assets/images/kym.jpg",
    description: "Slightly alcoholic fermented mare’s milk drink, traditional in Kyrgyz culture.",
    ingredients: [
      "1 liter mare’s milk",
      "1 tbsp starter culture or previous batch of kymyz"
    ],
    instructions: [
      "Pour mare’s milk into a clean container.",
      "Add starter culture, stir well.",
      "Cover and ferment at room temperature 24–48 hours.",
      "Serve chilled."
    ]
  }
],

"Uzbekistan": [
  {
    name: "Plov (Osh)",
    diet: ["Non-Vegetarian"],
    region: "Uzbekistan",
    calories: 550,
    protein: 30,
    fat: 20,
    carbs: 60,
    image: "/assets/images/plov.jpg",
    description: "Traditional Uzbek pilaf with rice, meat, carrots, and onions, a national staple.",
    ingredients: [
      "2 cups rice",
      "300g lamb or beef, chopped",
      "2 carrots, julienned",
      "1 onion, chopped",
      "3 tbsp vegetable oil",
      "1 tsp cumin",
      "Salt and pepper",
      "Water"
    ],
    instructions: [
      "Heat oil in a large pot, sauté onions until golden.",
      "Add meat and cook until browned.",
      "Add carrots, stir for a few minutes, then add rice and water.",
      "Season with cumin, salt, and pepper, cover and cook until rice is tender.",
      "Serve hot."
    ]
  },
  {
    name: "Manti",
    diet: ["Non-Vegetarian optional"],
    region: "Uzbekistan",
    calories: 250,
    protein: 10,
    fat: 12,
    carbs: 25,
    image: "/assets/images/manti.jpg",
    description: "Steamed dumplings filled with minced meat and onions, popular across Uzbekistan.",
    ingredients: [
      "10 sheets dough or phyllo",
      "200g minced lamb or beef",
      "1 onion, chopped",
      "Salt and pepper"
    ],
    instructions: [
      "Mix minced meat with onion, salt, and pepper.",
      "Place filling in dough squares, fold into dumplings and seal edges.",
      "Steam for 20–25 minutes until cooked.",
      "Serve hot with sour cream or yogurt."
    ]
  },
  {
    name: "Shurpa",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Uzbekistan",
    calories: 400,
    protein: 25,
    fat: 15,
    carbs: 35,
    image: "/assets/images/shurpa.jpg",
    description: "Rich meat and vegetable soup with herbs and spices, a classic Uzbek dish.",
    ingredients: [
      "300g lamb or beef, chopped",
      "1 onion, chopped",
      "2 carrots, diced",
      "2 potatoes, diced",
      "2 tbsp vegetable oil",
      "Salt, pepper, cumin",
      "Water"
    ],
    instructions: [
      "Heat oil in a pot, sauté meat until browned.",
      "Add onions, carrots, and potatoes, cook for 5–7 minutes.",
      "Add water and spices, simmer 40 minutes until tender.",
      "Serve hot."
    ]
  },
  {
    name: "Laghman",
    diet: ["Non-Vegetarian optional"],
    region: "Uzbekistan",
    calories: 400,
    protein: 20,
    fat: 15,
    carbs: 50,
    image: "/assets/images/lag.jpg",
    description: "Hand-pulled noodles with stir-fried meat and vegetables in a savory sauce.",
    ingredients: [
      "200g hand-pulled noodles or spaghetti",
      "200g beef or lamb, sliced thin",
      "1 onion, sliced",
      "1 bell pepper, sliced",
      "2 carrots, julienned",
      "2 tbsp soy sauce",
      "2 tbsp vegetable oil"
    ],
    instructions: [
      "Boil noodles according to instructions.",
      "Heat oil, stir-fry meat until browned.",
      "Add vegetables and soy sauce, cook until tender.",
      "Serve sauce over noodles."
    ]
  },
  {
    name: "Samsa",
    diet: ["Non-Vegetarian optional"],
    region: "Uzbekistan",
    calories: 250,
    protein: 8,
    fat: 12,
    carbs: 25,
    image: "/assets/images/samsa.jpg",
    description: "Baked pastry filled with meat, onions, or pumpkin, often eaten as a snack.",
    ingredients: [
      "10 sheets phyllo or pastry dough",
      "200g minced lamb or beef",
      "1 onion, chopped",
      "Salt and pepper",
      "1 tbsp vegetable oil"
    ],
    instructions: [
      "Mix minced meat with onion, salt, and pepper.",
      "Place filling on dough squares, fold into triangles and seal edges.",
      "Bake at 200°C (400°F) for 20–25 minutes until golden.",
      "Serve warm."
    ]
  },
  {
    name: "Non (Uzbek Flatbread)",
    diet: ["Vegetarian"],
    region: "Uzbekistan",
    calories: 150,
    protein: 4,
    fat: 5,
    carbs: 25,
    image: "/assets/images/non.jpg",
    description: "Round Uzbek flatbread, traditionally baked in clay ovens, served with meals.",
    ingredients: [
      "2 cups all-purpose flour",
      "1/2 cup water",
      "1/2 tsp salt",
      "1 tsp yeast",
      "Sesame seeds (optional)"
    ],
    instructions: [
      "Mix flour, water, salt, and yeast to form dough, let rise 1 hour.",
      "Shape into round breads, sprinkle with sesame seeds if desired.",
      "Bake at 200°C (400°F) for 15–20 minutes until golden.",
      "Serve warm."
    ]
  }
],

"Moldova": [
  {
    name: "Mămăligă",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Moldova",
    calories: 200,
    protein: 6,
    fat: 2,
    carbs: 40,
    image: "/assets/images/mamaliga.jpg",
    description: "Traditional cornmeal porridge, often served as a side with cheese or meat.",
    ingredients: [
      "1 cup cornmeal",
      "4 cups water",
      "1 tsp salt",
      "2 tbsp butter (optional)"
    ],
    instructions: [
      "Bring water and salt to a boil.",
      "Slowly add cornmeal, stirring continuously.",
      "Cook on low heat for 20–25 minutes, stirring often until thickened.",
      "Add butter if desired and serve hot."
    ]
  },
  {
    name: "Sarmale",
    diet: ["Non-Vegetarian"],
    region: "Moldova",
    calories: 350,
    protein: 20,
    fat: 15,
    carbs: 30,
    image: "/assets/images/sarmale.jpg",
    description: "Cabbage rolls stuffed with minced meat and rice, a staple Moldovan dish.",
    ingredients: [
      "10 cabbage leaves",
      "300g minced pork or beef",
      "1/2 cup rice",
      "1 onion, chopped",
      "Salt and pepper",
      "1 cup tomato sauce"
    ],
    instructions: [
      "Blanch cabbage leaves in boiling water until soft.",
      "Mix minced meat with rice, onion, salt, and pepper.",
      "Place filling on each leaf, roll and tuck edges.",
      "Place in a pot, cover with tomato sauce, simmer 45 minutes.",
      "Serve hot."
    ]
  },
  {
    name: "Zeama",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Moldova",
    calories: 300,
    protein: 20,
    fat: 10,
    carbs: 25,
    image: "/assets/images/zema.jpg",
    description: "Traditional Moldovan chicken soup with homemade noodles and vegetables.",
    ingredients: [
      "1 whole chicken",
      "2 carrots, sliced",
      "1 onion, chopped",
      "2 potatoes, diced",
      "Salt, pepper, dill",
      "Homemade noodles or pasta"
    ],
    instructions: [
      "Boil chicken in water, skim foam.",
      "Add vegetables and cook until tender.",
      "Add noodles and cook until done.",
      "Season with salt, pepper, and dill before serving."
    ]
  },
  {
    name: "Placinta",
    diet: ["Vegetarian optional"],
    region: "Moldova",
    calories: 250,
    protein: 6,
    fat: 12,
    carbs: 30,
    image: "/assets/images/placinta.jpg",
    description: "Traditional Moldovan pie filled with cheese, potatoes, or apples.",
    ingredients: [
      "2 cups flour",
      "1/2 cup water",
      "1/2 tsp salt",
      "Filling: cottage cheese, potatoes, or apples",
      "2 tbsp butter"
    ],
    instructions: [
      "Prepare dough with flour, water, and salt, roll into thin circles.",
      "Place filling in center, fold and seal edges.",
      "Bake at 180°C (350°F) for 20–25 minutes until golden.",
      "Brush with butter and serve warm."
    ]
  },
  {
    name: "Mititei (Mici)",
    diet: ["Non-Vegetarian"],
    region: "Moldova",
    calories: 400,
    protein: 25,
    fat: 30,
    carbs: 5,
    image: "/assets/images/mit.jpg",
    description: "Grilled skinless sausages made from a mix of beef, lamb, and spices.",
    ingredients: [
      "300g minced beef",
      "200g minced lamb",
      "4 garlic cloves, minced",
      "1 tsp baking soda",
      "1 tsp paprika",
      "Salt and pepper"
    ],
    instructions: [
      "Mix all ingredients thoroughly and let rest 1–2 hours.",
      "Shape into small sausages.",
      "Grill on medium heat until cooked and browned.",
      "Serve hot with mustard or bread."
    ]
  },
  {
    name: "Ciorbă de burtă",
    diet: ["Non-Vegetarian"],
    region: "Moldova",
    calories: 350,
    protein: 25,
    fat: 15,
    carbs: 20,
    image: "/assets/images/burta.jpg",
    description: "Tripe soup with a creamy, slightly sour flavor, popular in Moldova.",
    ingredients: [
      "500g beef tripe",
      "1 carrot, chopped",
      "1 onion, chopped",
      "2 tbsp vinegar",
      "2 egg yolks",
      "Salt, pepper, garlic"
    ],
    instructions: [
      "Boil tripe in water until tender, skim foam.",
      "Add vegetables and simmer 30 minutes.",
      "Mix egg yolks with some broth, then add to soup.",
      "Season with vinegar, salt, pepper, and garlic.",
      "Serve hot."
    ]
  }
],

"Albania": [
  {
    name: "Tavë Kosi",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Albania",
    calories: 450,
    protein: 30,
    fat: 20,
    carbs: 35,
    image: "/assets/images/tavi.jpg",
    description: "Baked lamb and rice casserole with a yogurt and egg sauce, Albania’s national dish.",
    ingredients: [
      "500g lamb, cubed",
      "1 cup rice",
      "2 cups yogurt",
      "2 eggs",
      "2 tbsp butter",
      "Salt and pepper"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Sauté lamb in butter until browned.",
      "Mix yogurt with eggs, salt, and pepper.",
      "Place lamb and rice in a baking dish, pour yogurt mixture over.",
      "Bake 45–50 minutes until golden and set. Serve warm."
    ]
  },
  {
    name: "Byrek",
    diet: ["Non-Vegetarian optional"],
    region: "Albania",
    calories: 300,
    protein: 10,
    fat: 15,
    carbs: 30,
    image: "/assets/images/byrk.jpg",
    description: "Savory pastry filled with cheese, spinach, or minced meat, popular across Albania.",
    ingredients: [
      "10 sheets phyllo dough",
      "200g feta cheese or minced meat",
      "1 onion, chopped (optional for meat)",
      "1 egg (optional)",
      "2 tbsp olive oil"
    ],
    instructions: [
      "Mix filling ingredients together.",
      "Place filling on phyllo sheets, fold or roll into desired shape.",
      "Brush with olive oil or egg wash.",
      "Bake at 180°C (350°F) for 20–25 minutes until golden.",
      "Serve warm."
    ]
  },
  {
    name: "Fërgesë Tirane",
    diet: ["Vegetarian optional", "Gluten-Free"],
    region: "Albania",
    calories: 350,
    protein: 15,
    fat: 20,
    carbs: 20,
    image: "/assets/images/tirane.jpg",
    description: "Baked dish of peppers, tomatoes, and cottage cheese, creamy and savory.",
    ingredients: [
      "3 bell peppers, chopped",
      "2 tomatoes, chopped",
      "200g cottage cheese",
      "1 onion, chopped",
      "2 tbsp olive oil",
      "Salt and pepper"
    ],
    instructions: [
      "Sauté onions and peppers in olive oil until soft.",
      "Add tomatoes and cook 5 minutes.",
      "Stir in cottage cheese, season with salt and pepper.",
      "Bake at 180°C (350°F) for 15 minutes.",
      "Serve warm."
    ]
  },
  {
    name: "Qofte (Albanian Meatballs)",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "Albania",
    calories: 400,
    protein: 25,
    fat: 25,
    carbs: 10,
    image: "/assets/images/qofte.jpg",
    description: "Grilled or fried spiced meatballs made with beef or lamb, served with bread or salad.",
    ingredients: [
      "500g minced beef or lamb",
      "1 onion, finely chopped",
      "1 tsp paprika",
      "1 tsp cumin",
      "Salt and pepper",
      "1 egg (optional)"
    ],
    instructions: [
      "Mix all ingredients thoroughly.",
      "Shape into small meatballs.",
      "Grill or fry in a pan with oil until browned and cooked through.",
      "Serve hot with salad or bread."
    ]
  },
  {
    name: "Petulla",
    diet: ["Vegetarian"],
    region: "Albania",
    calories: 200,
    protein: 4,
    fat: 10,
    carbs: 25,
    image: "/assets/images/petula.jpg",
    description: "Albanian fried dough, often eaten for breakfast or as a dessert with honey or sugar.",
    ingredients: [
      "2 cups flour",
      "1 cup warm milk or water",
      "1 tsp yeast",
      "1 tbsp sugar",
      "Pinch of salt",
      "Oil for frying"
    ],
    instructions: [
      "Mix ingredients to form dough, let rise 1 hour.",
      "Roll dough into small balls or discs.",
      "Fry in hot oil until golden brown.",
      "Drain and serve with honey or sugar."
    ]
  },
  {
    name: "Baklava (Albanian Style)",
    diet: ["Vegetarian"],
    region: "Albania",
    calories: 250,
    protein: 4,
    fat: 12,
    carbs: 30,
    image: "/assets/images/baklava.jpg",
    description: "Sweet layered pastry with nuts and syrup, enjoyed as a dessert in Albania.",
    ingredients: [
      "8 sheets phyllo dough",
      "1 cup chopped walnuts or almonds",
      "1/4 cup sugar",
      "1/2 tsp cinnamon",
      "1/3 cup honey or syrup",
      "2 tbsp melted butter"
    ],
    instructions: [
      "Layer phyllo sheets with butter, sprinkle nut mixture and sugar between layers.",
      "Bake at 180°C (350°F) for 25–30 minutes until golden.",
      "Pour honey or syrup over hot baklava, let cool, cut, and serve."
    ]
  }
],

"Indonesia": [
  {
    name: "Nasi Goreng",
    diet: ["Non-Vegetarian optional"],
    region: "Indonesia",
    calories: 450,
    protein: 20,
    fat: 15,
    carbs: 60,
    image: "/assets/images/nasi.jpg",
    description: "Famous Indonesian fried rice with vegetables, egg, and optional chicken or shrimp.",
    ingredients: [
      "2 cups cooked rice",
      "1 egg",
      "100g chicken or shrimp (optional)",
      "1 carrot, diced",
      "2 tbsp soy sauce",
      "1 clove garlic, minced",
      "2 tbsp oil",
      "Salt and pepper"
    ],
    instructions: [
      "Heat oil in a pan, sauté garlic until fragrant.",
      "Add chicken or shrimp and cook through.",
      "Add carrots and stir-fry for 2–3 minutes.",
      "Add rice and soy sauce, mix well.",
      "Push rice aside, scramble the egg, then mix with rice.",
      "Season with salt and pepper and serve hot."
    ]
  },
  {
    name: "Gado-Gado",
    diet: ["Vegetarian", "Gluten-Free optional"],
    region: "Indonesia",
    calories: 350,
    protein: 12,
    fat: 20,
    carbs: 35,
    image: "/assets/images/gado.jpg",
    description: "Vegetable salad with peanut sauce, boiled eggs, and tofu, a popular Indonesian street food.",
    ingredients: [
      "1 cup boiled vegetables (beans, cabbage, carrots)",
      "1 boiled egg",
      "100g tofu, fried",
      "3 tbsp peanut butter",
      "1 tbsp soy sauce",
      "1 tsp lime juice",
      "1 clove garlic, minced",
      "Water to thin sauce"
    ],
    instructions: [
      "Mix peanut butter, soy sauce, lime juice, garlic, and water to make sauce.",
      "Arrange vegetables, tofu, and egg on a plate.",
      "Pour peanut sauce over and serve."
    ]
  },
  {
    name: "Satay (Sate)",
    diet: ["Non-Vegetarian"],
    region: "Indonesia",
    calories: 400,
    protein: 25,
    fat: 20,
    carbs: 25,
    image: "/assets/images/satey.jpg",
    description: "Skewered and grilled meat served with peanut sauce, a signature Indonesian dish.",
    ingredients: [
      "300g chicken, beef, or lamb, cubed",
      "Bamboo skewers",
      "2 tbsp soy sauce",
      "1 tbsp oil",
      "Peanut sauce (optional)"
    ],
    instructions: [
      "Marinate meat with soy sauce and oil for 30 minutes.",
      "Thread meat onto skewers.",
      "Grill over medium heat until cooked and browned.",
      "Serve with peanut sauce."
    ]
  },
  {
    name: "Rendang",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Indonesia",
    calories: 500,
    protein: 35,
    fat: 35,
    carbs: 10,
    image: "/assets/images/rendang.jpg",
    description: "Slow-cooked spicy beef in coconut milk and rich Indonesian spices.",
    ingredients: [
      "500g beef, cubed",
      "1 cup coconut milk",
      "2 tbsp chili paste",
      "2 cloves garlic, minced",
      "1 onion, chopped",
      "1 tsp turmeric",
      "1 tsp ginger, minced",
      "Salt to taste"
    ],
    instructions: [
      "Sauté onions, garlic, and ginger until fragrant.",
      "Add beef and brown on all sides.",
      "Add coconut milk, chili paste, turmeric, and salt.",
      "Simmer on low heat 2–3 hours until beef is tender and sauce thickens.",
      "Serve hot with rice."
    ]
  },
  {
    name: "Bakso",
    diet: ["Non-Vegetarian"],
    region: "Indonesia",
    calories: 300,
    protein: 20,
    fat: 10,
    carbs: 30,
    image: "/assets/images/bakso.jpg",
    description: "Indonesian meatball soup often served with noodles and broth.",
    ingredients: [
      "200g ground beef",
      "1 egg",
      "1/2 cup tapioca starch",
      "2 cloves garlic, minced",
      "Salt and pepper",
      "4 cups beef broth",
      "Noodles and vegetables (optional)"
    ],
    instructions: [
      "Mix beef, egg, starch, garlic, salt, and pepper to form meatballs.",
      "Boil meatballs in broth until cooked through.",
      "Add noodles and vegetables if desired.",
      "Serve hot."
    ]
  },
  {
    name: "Tempeh Goreng",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Indonesia",
    calories: 250,
    protein: 15,
    fat: 12,
    carbs: 20,
    image: "/assets/images/temph.jpg",
    description: "Fried fermented soybean cakes, a popular protein source in Indonesia.",
    ingredients: [
      "200g tempeh, sliced",
      "2 tbsp soy sauce",
      "1 clove garlic, minced",
      "Oil for frying"
    ],
    instructions: [
      "Marinate tempeh in soy sauce and garlic for 15 minutes.",
      "Heat oil in a pan and fry tempeh until golden brown on both sides.",
      "Drain and serve hot as a side or snack."
    ]
  }
],

"Luxembourg": [
  {
    name: "Judd mat Gaardebounen",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "Luxembourg",
    calories: 500,
    protein: 35,
    fat: 25,
    carbs: 30,
    image: "/assets/images/judd.jpg",
    description: "Smoked collar of pork with broad beans, a traditional national dish.",
    ingredients: [
      "500g smoked pork collar",
      "500g broad beans",
      "1 onion, chopped",
      "2 tbsp butter",
      "Salt and pepper",
      "Water or broth"
    ],
    instructions: [
      "Boil pork in water until tender, then remove and slice.",
      "Sauté onions in butter, add broad beans and cook until tender.",
      "Serve pork on top of beans with cooking broth.",
      "Season with salt and pepper to taste."
    ]
  },
  {
    name: "Bouneschlupp",
    diet: ["Vegetarian optional"],
    region: "Luxembourg",
    calories: 300,
    protein: 10,
    fat: 15,
    carbs: 30,
    image: "/assets/images/bones.jpg",
    description: "Luxembourgish green bean soup, creamy and hearty, often with bacon or ham.",
    ingredients: [
      "300g green beans",
      "1 potato, diced",
      "1 onion, chopped",
      "100g bacon or smoked ham (optional)",
      "1 tbsp butter",
      "Salt and pepper",
      "1 liter water or broth"
    ],
    instructions: [
      "Sauté onions and bacon in butter.",
      "Add water or broth, potatoes, and beans, simmer until tender.",
      "Season with salt and pepper.",
      "Serve hot."
    ]
  },
  {
    name: "Gromperekichelcher",
    diet: ["Vegetarian"],
    region: "Luxembourg",
    calories: 250,
    protein: 4,
    fat: 12,
    carbs: 30,
    image: "/assets/images/gromp.jpg",
    description: "Crispy Luxembourgish potato pancakes, usually served as street food or snack.",
    ingredients: [
      "500g potatoes, grated",
      "1 onion, grated",
      "1 egg",
      "2 tbsp flour",
      "Salt and pepper",
      "Oil for frying"
    ],
    instructions: [
      "Mix potatoes, onion, egg, flour, salt, and pepper.",
      "Shape into small patties.",
      "Fry in hot oil until golden brown on both sides.",
      "Drain and serve hot."
    ]
  },
  {
    name: "Quetschentaart",
    diet: ["Vegetarian"],
    region: "Luxembourg",
    calories: 300,
    protein: 4,
    fat: 15,
    carbs: 40,
    image: "/assets/images/quet.jpg",
    description: "Traditional Luxembourgish plum tart, served as a dessert or for coffee time.",
    ingredients: [
      "200g flour",
      "100g butter",
      "50g sugar",
      "1 egg",
      "500g plums, pitted and halved",
      "1 tsp cinnamon"
    ],
    instructions: [
      "Prepare shortcrust pastry with flour, butter, sugar, and egg.",
      "Roll out dough into a tart pan.",
      "Arrange plums on top, sprinkle with cinnamon.",
      "Bake at 180°C (350°F) for 25–30 minutes until golden.",
      "Serve warm or at room temperature."
    ]
  },
  {
    name: "F'rell am Rèisleck",
    diet: ["Non-Vegetarian"],
    region: "Luxembourg",
    calories: 350,
    protein: 25,
    fat: 15,
    carbs: 20,
    image: "/assets/images/am.jpg",
    description: "Trout baked in Riesling wine, a delicate fish dish from Luxembourg.",
    ingredients: [
      "2 trout, cleaned",
      "100ml Riesling wine",
      "1 lemon, sliced",
      "2 tbsp butter",
      "Salt and pepper",
      "Fresh herbs (parsley, thyme)"
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Place trout in baking dish, season with salt and pepper.",
      "Add lemon slices, butter, and wine over fish.",
      "Bake 20–25 minutes until cooked through.",
      "Garnish with fresh herbs and serve."
    ]
  },
  {
    name: "Kachkéis (Cabbage Cheese Pie)",
    diet: ["Vegetarian optional"],
    region: "Luxembourg",
    calories: 300,
    protein: 10,
    fat: 15,
    carbs: 30,
    image: "/assets/images/kach.jpg",
    description: "Luxembourgish cabbage and cheese pie, often served as a hearty lunch.",
    ingredients: [
      "200g puff pastry",
      "300g cabbage, shredded",
      "150g cheese, grated",
      "1 onion, chopped",
      "2 tbsp butter",
      "Salt and pepper"
    ],
    instructions: [
      "Sauté onions and cabbage in butter until soft, season with salt and pepper.",
      "Place puff pastry in a pie dish, add cabbage mixture, top with cheese.",
      "Bake at 180°C (350°F) for 25–30 minutes until golden.",
      "Serve warm."
    ]
  }
],

"Vietnam": [
  {
    name: "Phở",
    diet: ["Non-Vegetarian optional", "Gluten-Free"],
    region: "Vietnam",
    calories: 350,
    protein: 25,
    fat: 10,
    carbs: 40,
    image: "/assets/images/pho.jpg",
    description: "Vietnamese noodle soup with aromatic broth, rice noodles, and herbs, often with beef or chicken.",
    ingredients: [
      "200g rice noodles",
      "150g beef or chicken",
      "1 onion, sliced",
      "2 cloves garlic",
      "1 cinnamon stick",
      "2 star anise",
      "4 cups beef or chicken broth",
      "Fresh herbs (cilantro, basil), lime, chili"
    ],
    instructions: [
      "Boil broth with onion, garlic, cinnamon, and star anise for 20–30 minutes.",
      "Cook rice noodles according to package instructions.",
      "Slice meat thinly and place in bowl with noodles.",
      "Pour hot broth over, garnish with herbs, lime, and chili.",
      "Serve immediately."
    ]
  },
  {
    name: "Bánh Mì",
    diet: ["Non-Vegetarian optional"],
    region: "Vietnam",
    calories: 400,
    protein: 15,
    fat: 15,
    carbs: 50,
    image: "/assets/images/mi.jpg",
    description: "Vietnamese baguette sandwich with pickled vegetables, meat, and fresh herbs.",
    ingredients: [
      "1 small baguette",
      "100g grilled pork or chicken",
      "Pickled carrots and daikon",
      "Cucumber slices",
      "Fresh cilantro",
      "Mayonnaise or butter",
      "Chili (optional)"
    ],
    instructions: [
      "Slice baguette and lightly toast if desired.",
      "Spread mayonnaise or butter inside.",
      "Add meat, pickled vegetables, cucumber, and herbs.",
      "Add chili for extra heat if desired and serve."
    ]
  },
  {
    name: "Gỏi Cuốn (Fresh Spring Rolls)",
    diet: ["Vegetarian optional", "Gluten-Free"],
    region: "Vietnam",
    calories: 200,
    protein: 6,
    fat: 5,
    carbs: 30,
    image: "/assets/images/goi.jpg",
    description: "Rice paper rolls filled with shrimp, pork, or vegetables, served with peanut sauce.",
    ingredients: [
      "6 rice paper sheets",
      "100g shrimp or tofu",
      "Rice vermicelli, cooked",
      "Lettuce and fresh herbs",
      "Peanut sauce for dipping"
    ],
    instructions: [
      "Dip rice paper in warm water to soften.",
      "Place shrimp/tofu, vermicelli, lettuce, and herbs on paper.",
      "Roll tightly from one end, fold sides in.",
      "Serve with peanut sauce."
    ]
  },
  {
    name: "Bún Chả",
    diet: ["Non-Vegetarian"],
    region: "Vietnam",
    calories: 400,
    protein: 25,
    fat: 15,
    carbs: 40,
    image: "/assets/images/bun.jpg",
    description: "Grilled pork patties and slices served with vermicelli noodles, herbs, and dipping sauce.",
    ingredients: [
      "200g minced pork",
      "2 pork slices",
      "1 cup rice vermicelli",
      "Fresh herbs (mint, cilantro, lettuce)",
      "Dipping sauce: fish sauce, lime, sugar, chili, garlic"
    ],
    instructions: [
      "Form minced pork into small patties, grill alongside pork slices.",
      "Cook rice vermicelli according to package instructions.",
      "Arrange noodles, herbs, and grilled meat in bowls.",
      "Serve with dipping sauce."
    ]
  },
  {
    name: "Cao Lầu",
    diet: ["Non-Vegetarian optional"],
    region: "Vietnam",
    calories: 450,
    protein: 20,
    fat: 15,
    carbs: 55,
    image: "/assets/images/cao.jpg",
    description: "Regional noodle dish from Hoi An with pork, herbs, and chewy rice noodles.",
    ingredients: [
      "200g thick rice noodles",
      "150g pork, sliced",
      "Fresh greens and herbs",
      "Fried shallots",
      "Soy sauce and broth"
    ],
    instructions: [
      "Cook noodles until al dente.",
      "Sauté pork slices until cooked.",
      "Place noodles in bowl, top with pork, greens, herbs, and fried shallots.",
      "Drizzle with soy sauce and broth to taste, serve."
    ]
  },
  {
    name: "Chè Ba Màu",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Vietnam",
    calories: 300,
    protein: 6,
    fat: 5,
    carbs: 60,
    image: "/assets/images/che.jpg",
    description: "Vietnamese three-color dessert with beans, jelly, and coconut milk.",
    ingredients: [
      "1/2 cup red beans, cooked",
      "1/2 cup mung beans, cooked",
      "1/2 cup green jelly",
      "1 cup coconut milk",
      "Sugar to taste",
      "Ice cubes (optional)"
    ],
    instructions: [
      "Layer red beans, mung beans, and jelly in a glass.",
      "Pour sweetened coconut milk over the top.",
      "Add ice cubes if desired.",
      "Serve chilled as a dessert."
    ]
  }
],

"Thailand": [
  {
    name: "Pad Thai",
    diet: ["Non-Vegetarian optional", "Gluten-Free optional"],
    region: "Thailand",
    calories: 400,
    protein: 15,
    fat: 12,
    carbs: 55,
    image: "/assets/images/pad1.jpg",
    description: "Stir-fried rice noodles with shrimp, tofu, peanuts, and vegetables, Thailand’s most famous dish.",
    ingredients: [
      "200g rice noodles",
      "100g shrimp or tofu",
      "2 eggs",
      "2 cloves garlic, minced",
      "1 cup bean sprouts",
      "2 tbsp fish sauce or soy sauce",
      "1 tbsp tamarind paste",
      "1 tbsp sugar",
      "2 tbsp oil",
      "Chopped peanuts and lime for garnish"
    ],
    instructions: [
      "Cook rice noodles according to package instructions.",
      "Heat oil in a pan, sauté garlic, add shrimp or tofu until cooked.",
      "Push ingredients to side, scramble eggs, then mix with noodles.",
      "Add noodles, fish sauce, tamarind paste, sugar, and bean sprouts. Toss well.",
      "Garnish with chopped peanuts and lime, serve immediately."
    ]
  },
  {
    name: "Tom Yum Goong",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Thailand",
    calories: 250,
    protein: 20,
    fat: 10,
    carbs: 15,
    image: "/assets/images/tom.jpg",
    description: "Spicy and sour Thai shrimp soup with lemongrass, kaffir lime leaves, and chili.",
    ingredients: [
      "200g shrimp, peeled",
      "4 cups chicken or vegetable broth",
      "2 stalks lemongrass, smashed",
      "3 kaffir lime leaves",
      "2-3 Thai chilies, sliced",
      "1/2 cup mushrooms, sliced",
      "2 tbsp fish sauce",
      "2 tbsp lime juice"
    ],
    instructions: [
      "Bring broth, lemongrass, lime leaves, and chilies to a boil.",
      "Add mushrooms and cook 3–4 minutes.",
      "Add shrimp and cook until pink.",
      "Season with fish sauce and lime juice.",
      "Serve hot."
    ]
  },
  {
    name: "Green Curry (Gaeng Keow Wan)",
    diet: ["Non-Vegetarian optional", "Gluten-Free"],
    region: "Thailand",
    calories: 450,
    protein: 25,
    fat: 30,
    carbs: 20,
    image: "/assets/images/green.jpg",
    description: "Creamy Thai curry with coconut milk, green curry paste, meat or tofu, and vegetables.",
    ingredients: [
      "200g chicken or tofu",
      "1 cup coconut milk",
      "2 tbsp green curry paste",
      "1 cup vegetables (eggplant, bell pepper)",
      "2 tbsp fish sauce or soy sauce",
      "1 tsp sugar",
      "Fresh basil leaves"
    ],
    instructions: [
      "Sauté green curry paste in a pan for 1–2 minutes.",
      "Add coconut milk and bring to a simmer.",
      "Add chicken/tofu and vegetables, cook until tender.",
      "Season with fish sauce and sugar.",
      "Garnish with basil leaves and serve with rice."
    ]
  },
  {
    name: "Som Tam (Green Papaya Salad)",
    diet: ["Vegetarian optional", "Gluten-Free"],
    region: "Thailand",
    calories: 150,
    protein: 3,
    fat: 5,
    carbs: 25,
    image: "/assets/images/sam.jpg",
    description: "Spicy and tangy green papaya salad with lime, chilies, peanuts, and optional dried shrimp.",
    ingredients: [
      "1 green papaya, shredded",
      "1-2 Thai chilies, chopped",
      "1 clove garlic",
      "1 tbsp fish sauce or soy sauce",
      "1 tbsp lime juice",
      "1 tsp sugar",
      "2 tbsp roasted peanuts",
      "Optional: dried shrimp or cherry tomatoes"
    ],
    instructions: [
      "Pound garlic and chilies in a mortar, add sugar, fish sauce, and lime juice.",
      "Toss shredded papaya with dressing.",
      "Add peanuts and optional ingredients, mix well.",
      "Serve immediately."
    ]
  },
  {
    name: "Mango Sticky Rice (Khao Niew Mamuang)",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Thailand",
    calories: 350,
    protein: 5,
    fat: 10,
    carbs: 65,
    image: "/assets/images/mango.jpg",
    description: "Sweet sticky rice with coconut milk served with ripe mango, a popular Thai dessert.",
    ingredients: [
      "1 cup glutinous rice",
      "1 cup coconut milk",
      "1/4 cup sugar",
      "1/4 tsp salt",
      "1 ripe mango, sliced"
    ],
    instructions: [
      "Soak rice for 1 hour, then steam until cooked.",
      "Heat coconut milk with sugar and salt until dissolved.",
      "Pour coconut milk over rice, mix, and let it absorb for 10 minutes.",
      "Serve rice with sliced mango."
    ]
  },
  {
    name: "Pad Kra Pao (Thai Basil Chicken)",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "Thailand",
    calories: 400,
    protein: 25,
    fat: 20,
    carbs: 30,
    image: "/assets/images/kra.jpg",
    description: "Stir-fried chicken with holy basil, garlic, and chili, served over rice with a fried egg.",
    ingredients: [
      "200g chicken, minced",
      "3 cloves garlic, minced",
      "2-3 Thai chilies, chopped",
      "1 cup fresh basil leaves",
      "1 tbsp soy sauce",
      "1 tsp sugar",
      "2 tbsp oil",
      "Cooked rice and fried egg to serve"
    ],
    instructions: [
      "Heat oil, sauté garlic and chilies until fragrant.",
      "Add chicken, cook until no longer pink.",
      "Add soy sauce, sugar, and basil leaves, stir-fry quickly.",
      "Serve over rice with a fried egg on top."
    ]
  }
],

"Cambodia": [
  {
    name: "Amok Trey",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Cambodia",
    calories: 400,
    protein: 25,
    fat: 20,
    carbs: 25,
    image: "/assets/images/amok.jpg",
    description: "Traditional Cambodian fish curry steamed in banana leaves with coconut milk and spices.",
    ingredients: [
      "200g white fish fillets",
      "1 cup coconut milk",
      "2 tbsp kroeung (Cambodian curry paste)",
      "1 egg",
      "1 tsp sugar",
      "Banana leaves for steaming (optional)",
      "Fresh herbs (basil or kaffir lime leaves)"
    ],
    instructions: [
      "Mix coconut milk, kroeung, egg, and sugar to form a sauce.",
      "Add fish fillets and marinate briefly.",
      "Wrap in banana leaves or place in a heatproof dish.",
      "Steam for 15–20 minutes until fish is cooked.",
      "Garnish with fresh herbs and serve with rice."
    ]
  },
  {
    name: "Nom Banh Chok",
    diet: ["Vegetarian optional", "Gluten-Free"],
    region: "Cambodia",
    calories: 350,
    protein: 10,
    fat: 10,
    carbs: 55,
    image: "/assets/images/nom.jpg",
    description: "Cambodian rice noodle dish with fish gravy and fresh vegetables, eaten commonly for breakfast.",
    ingredients: [
      "200g rice noodles",
      "100g fish fillets",
      "1 cup coconut milk",
      "2 tbsp fish sauce",
      "Fresh vegetables (cucumber, bean sprouts, herbs)",
      "Lime wedges"
    ],
    instructions: [
      "Cook rice noodles according to package instructions.",
      "Simmer fish with coconut milk and fish sauce to make gravy.",
      "Place noodles in a bowl, pour fish gravy over.",
      "Top with fresh vegetables and squeeze lime juice before serving."
    ]
  },
  {
    name: "Bai Sach Chrouk",
    diet: ["Non-Vegetarian"],
    region: "Cambodia",
    calories: 400,
    protein: 20,
    fat: 15,
    carbs: 50,
    image: "/assets/images/bai.jpg",
    description: "Grilled pork with broken rice, a popular Cambodian breakfast dish.",
    ingredients: [
      "200g thinly sliced pork",
      "2 cups cooked broken rice",
      "2 cloves garlic, minced",
      "1 tbsp soy sauce",
      "1 tbsp palm sugar",
      "Oil for grilling",
      "Cucumber slices and pickles for serving"
    ],
    instructions: [
      "Marinate pork with garlic, soy sauce, and palm sugar for at least 30 minutes.",
      "Grill pork until cooked and slightly caramelized.",
      "Serve over broken rice with cucumber and pickles."
    ]
  },
  {
    name: "Kuy Teav",
    diet: ["Non-Vegetarian optional", "Gluten-Free"],
    region: "Cambodia",
    calories: 350,
    protein: 20,
    fat: 10,
    carbs: 45,
    image: "/assets/images/kuy.jpg",
    description: "Cambodian noodle soup made with pork or beef broth, rice noodles, and herbs.",
    ingredients: [
      "200g rice noodles",
      "150g pork or beef, thinly sliced",
      "4 cups pork or beef broth",
      "1 clove garlic, minced",
      "Bean sprouts, herbs (cilantro, green onions), lime"
    ],
    instructions: [
      "Boil broth with garlic until aromatic.",
      "Add meat and cook until tender.",
      "Cook rice noodles separately, place in bowls.",
      "Pour hot broth and meat over noodles, garnish with herbs and lime."
    ]
  },
  {
    name: "Lok Lak",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "Cambodia",
    calories: 450,
    protein: 30,
    fat: 25,
    carbs: 30,
    image: "/assets/images/lak.jpg",
    description: "Stir-fried beef slices served with rice, lettuce, tomatoes, and a lime-pepper dipping sauce.",
    ingredients: [
      "200g beef, sliced",
      "2 tbsp soy sauce",
      "1 tsp oyster sauce",
      "1 clove garlic, minced",
      "Lettuce and tomato slices for serving",
      "Lime and black pepper for dipping"
    ],
    instructions: [
      "Marinate beef with soy sauce, oyster sauce, and garlic for 15–20 minutes.",
      "Stir-fry beef over high heat until cooked.",
      "Serve with rice, lettuce, tomatoes, and dipping sauce made from lime and black pepper."
    ]
  },
  {
    name: "Num Ansom Chek",
    diet: ["Vegetarian optional"],
    region: "Cambodia",
    calories: 250,
    protein: 4,
    fat: 8,
    carbs: 45,
    image: "/assets/images/num.jpg",
    description: "Sticky rice cake with banana or coconut filling, wrapped in banana leaves and steamed.",
    ingredients: [
      "1 cup glutinous rice",
      "1 ripe banana or coconut filling",
      "Banana leaves for wrapping",
      "1/4 cup sugar",
      "1/2 tsp salt"
    ],
    instructions: [
      "Soak glutinous rice for at least 2 hours.",
      "Place rice and filling on banana leaves and wrap tightly.",
      "Steam for 30–40 minutes until rice is cooked.",
      "Serve warm as a dessert or snack."
    ]
  }
],

"Philippines": [
  {
    name: "Adobo",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "Philippines",
    calories: 400,
    protein: 25,
    fat: 20,
    carbs: 25,
    image: "/assets/images/adobo.jpg",
    description: "Savory and tangy chicken or pork stew cooked in soy sauce, vinegar, garlic, and spices.",
    ingredients: [
      "500g chicken or pork, cut into pieces",
      "1/4 cup soy sauce",
      "1/4 cup vinegar",
      "4 cloves garlic, minced",
      "2 bay leaves",
      "1 tsp black peppercorns",
      "1 tbsp oil"
    ],
    instructions: [
      "Heat oil in a pan and sauté garlic until fragrant.",
      "Add meat and cook until lightly browned.",
      "Add soy sauce, vinegar, bay leaves, and peppercorns. Bring to a boil.",
      "Simmer for 30–40 minutes until meat is tender and sauce thickens.",
      "Serve with steamed rice."
    ]
  },
  {
    name: "Sinigang",
    diet: ["Non-Vegetarian optional", "Gluten-Free"],
    region: "Philippines",
    calories: 300,
    protein: 20,
    fat: 8,
    carbs: 35,
    image: "/assets/images/sini.jpg",
    description: "Sour soup made with tamarind, pork, shrimp, or fish, and assorted vegetables.",
    ingredients: [
      "200g pork or shrimp",
      "1 tamarind soup base (or fresh tamarind)",
      "1 cup vegetables (radish, okra, string beans, eggplant)",
      "1 tomato, quartered",
      "1 onion, quartered",
      "4 cups water"
    ],
    instructions: [
      "Boil water with onion and tomato.",
      "Add meat or shrimp and cook until tender.",
      "Add vegetables and tamarind base, simmer 5–10 minutes.",
      "Adjust sourness with more tamarind if needed, serve hot."
    ]
  },
  {
    name: "Lechon Kawali",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Philippines",
    calories: 600,
    protein: 40,
    fat: 45,
    carbs: 10,
    image: "/assets/images/lechon.jpg",
    description: "Crispy pan-fried pork belly served with dipping sauce, a popular festive dish.",
    ingredients: [
      "500g pork belly",
      "Salt and pepper",
      "Water for boiling",
      "Oil for deep frying"
    ],
    instructions: [
      "Boil pork belly in water with salt until tender, then drain and dry.",
      "Deep-fry pork in hot oil until crispy and golden brown.",
      "Slice and serve with vinegar or liver sauce."
    ]
  },
  {
    name: "Pancit Canton",
    diet: ["Non-Vegetarian optional"],
    region: "Philippines",
    calories: 350,
    protein: 15,
    fat: 12,
    carbs: 50,
    image: "/assets/images/pan.jpg",
    description: "Stir-fried egg noodles with vegetables, meat, and soy sauce, served at celebrations.",
    ingredients: [
      "200g egg noodles",
      "100g pork, chicken, or shrimp",
      "1 carrot, julienned",
      "1/2 cup cabbage, shredded",
      "2 cloves garlic, minced",
      "2 tbsp soy sauce",
      "2 tbsp oil"
    ],
    instructions: [
      "Cook noodles according to package instructions.",
      "Heat oil, sauté garlic, then add meat until cooked.",
      "Add vegetables and cook 2–3 minutes.",
      "Add noodles and soy sauce, toss well, and serve hot."
    ]
  },
  {
    name: "Halo-Halo",
    diet: ["Vegetarian optional", "Gluten-Free"],
    region: "Philippines",
    calories: 300,
    protein: 5,
    fat: 8,
    carbs: 60,
    image: "/assets/images/halo.jpg",
    description: "Colorful Filipino dessert with shaved ice, sweet beans, fruits, jelly, and evaporated milk.",
    ingredients: [
      "1/4 cup sweet red beans",
      "1/4 cup sweetened jackfruit or banana",
      "1/4 cup nata de coco",
      "Shaved ice",
      "Evaporated milk",
      "Optional: ube ice cream, sweet corn"
    ],
    instructions: [
      "Layer sweet beans, fruits, and jelly in a tall glass.",
      "Add shaved ice on top.",
      "Pour evaporated milk over ice.",
      "Top with ube ice cream if desired and serve immediately."
    ]
  },
  {
    name: "Bistek Tagalog",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "Philippines",
    calories: 400,
    protein: 30,
    fat: 20,
    carbs: 25,
    image: "/assets/images/bis.jpg",
    description: "Filipino beef steak marinated in soy sauce and calamansi juice, sautéed with onions.",
    ingredients: [
      "200g beef, thinly sliced",
      "1/4 cup soy sauce",
      "2 tbsp calamansi or lime juice",
      "1 onion, sliced",
      "2 tbsp oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Marinate beef in soy sauce and calamansi for 15–30 minutes.",
      "Heat oil, sauté onions until soft.",
      "Add beef and cook until tender and slightly caramelized.",
      "Serve with steamed rice."
    ]
  }
],

"Brazil": [
  {
    name: "Feijoada",
    diet: ["Non-Vegetarian"],
    region: "Brazil",
    calories: 550,
    protein: 35,
    fat: 25,
    carbs: 50,
    image: "/assets/images/fejoda.jpg",
    description: "Hearty black bean stew with pork and beef, a traditional Brazilian comfort food.",
    ingredients: [
      "200g black beans",
      "150g pork (shoulder, sausage, or ribs)",
      "100g beef, cubed",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "2 bay leaves",
      "Salt and pepper to taste",
      "2 tbsp oil"
    ],
    instructions: [
      "Soak black beans overnight, then drain.",
      "Heat oil, sauté onion and garlic until fragrant.",
      "Add pork and beef, cook until browned.",
      "Add beans, bay leaves, water to cover, simmer 2–3 hours until tender.",
      "Season with salt and pepper and serve with rice."
    ]
  },
  {
    name: "Pão de Queijo",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Brazil",
    calories: 150,
    protein: 4,
    fat: 6,
    carbs: 18,
    image: "/assets/images/pao.jpg",
    description: "Brazilian cheese bread made from tapioca flour, crispy outside and chewy inside.",
    ingredients: [
      "250g tapioca flour",
      "100ml milk",
      "50ml oil",
      "1 egg",
      "100g grated cheese (Parmesan or mozzarella)",
      "Pinch of salt"
    ],
    instructions: [
      "Heat milk and oil, then pour over tapioca flour and mix.",
      "Add egg and cheese, knead into a dough.",
      "Form small balls and place on a baking tray.",
      "Bake at 180°C (350°F) for 15–20 minutes until golden.",
      "Serve warm."
    ]
  },
  {
    name: "Moqueca (Bahian Fish Stew)",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Brazil",
    calories: 400,
    protein: 25,
    fat: 20,
    carbs: 25,
    image: "/assets/images/moqeqa.jpg",
    description: "Brazilian fish stew with coconut milk, palm oil, tomatoes, onions, and peppers.",
    ingredients: [
      "200g firm white fish",
      "1 onion, sliced",
      "1 bell pepper, sliced",
      "2 tomatoes, chopped",
      "1 cup coconut milk",
      "1 tbsp palm oil",
      "2 tbsp cilantro, chopped",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Layer onions, peppers, and tomatoes in a pan.",
      "Place fish on top, pour coconut milk and palm oil.",
      "Simmer on low heat 15–20 minutes until fish is cooked.",
      "Garnish with cilantro and serve with rice."
    ]
  },
  {
    name: "Brigadeiro",
    diet: ["Vegetarian"],
    region: "Brazil",
    calories: 100,
    protein: 1,
    fat: 5,
    carbs: 15,
    image: "/assets/images/brigadio.jpg",
    description: "Popular Brazilian chocolate truffle made with condensed milk and cocoa powder.",
    ingredients: [
      "1 can condensed milk",
      "2 tbsp cocoa powder",
      "1 tbsp butter",
      "Chocolate sprinkles for coating"
    ],
    instructions: [
      "In a pan, combine condensed milk, cocoa powder, and butter over medium heat.",
      "Stir constantly until mixture thickens (about 10 minutes).",
      "Cool slightly, roll into small balls, and coat with chocolate sprinkles.",
      "Serve at room temperature."
    ]
  },
  {
    name: "Coxinha",
    diet: ["Non-Vegetarian"],
    region: "Brazil",
    calories: 250,
    protein: 10,
    fat: 12,
    carbs: 25,
    image: "/assets/images/coxinha.jpg",
    description: "Deep-fried chicken croquette shaped like a teardrop, a popular Brazilian snack.",
    ingredients: [
      "200g shredded chicken",
      "1 cup chicken broth",
      "1 cup flour",
      "1 egg",
      "Breadcrumbs",
      "Oil for frying",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Cook chicken in broth, shred finely.",
      "Mix flour into remaining broth to form a dough.",
      "Shape dough into small teardrops, stuff with chicken.",
      "Dip in egg and coat with breadcrumbs.",
      "Deep-fry until golden brown, serve hot."
    ]
  },
  {
    name: "Açaí Bowl",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Brazil",
    calories: 300,
    protein: 5,
    fat: 5,
    carbs: 60,
    image: "/assets/images/bowl.jpg",
    description: "Frozen açaí puree blended and topped with granola, banana, and fruits, a refreshing Brazilian treat.",
    ingredients: [
      "100g frozen açaí puree",
      "1 banana, sliced",
      "1/4 cup granola",
      "Berries and honey for topping"
    ],
    instructions: [
      "Blend açaí puree until smooth.",
      "Pour into a bowl and top with banana, granola, berries, and drizzle honey.",
      "Serve immediately."
    ]
  }
],

"Costa Rica": [
  {
    name: "Gallo Pinto",
    diet: ["Vegetarian optional", "Gluten-Free"],
    region: "Costa Rica",
    calories: 350,
    protein: 12,
    fat: 10,
    carbs: 50,
    image: "/assets/images/gallo.jpg",
    description: "Traditional Costa Rican breakfast of rice and beans stir-fried with onions, peppers, and cilantro.",
    ingredients: [
      "1 cup cooked rice",
      "1 cup cooked black beans",
      "1 small onion, chopped",
      "1/2 red bell pepper, chopped",
      "2 cloves garlic, minced",
      "2 tbsp chopped cilantro",
      "2 tbsp oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Heat oil in a pan, sauté onion, bell pepper, and garlic until soft.",
      "Add rice and beans, stir-fry until heated through.",
      "Add cilantro, salt, and pepper, mix well.",
      "Serve hot, often with eggs or fried plantains."
    ]
  },
  {
    name: "Casado",
    diet: ["Non-Vegetarian optional", "Gluten-Free"],
    region: "Costa Rica",
    calories: 500,
    protein: 30,
    fat: 20,
    carbs: 50,
    image: "/assets/images/casado.jpg",
    description: "Traditional Costa Rican lunch plate with rice, beans, plantains, salad, and protein (chicken, beef, or fish).",
    ingredients: [
      "1 cup cooked rice",
      "1/2 cup cooked black beans",
      "1 portion grilled chicken, beef, or fish",
      "1/2 cup fried plantains",
      "Salad (lettuce, tomato, cucumber)"
    ],
    instructions: [
      "Plate rice and beans side by side.",
      "Add protein of choice and fried plantains.",
      "Serve with a fresh salad on the side."
    ]
  },
  {
    name: "Arroz con Leche",
    diet: ["Vegetarian"],
    region: "Costa Rica",
    calories: 250,
    protein: 5,
    fat: 5,
    carbs: 45,
    image: "/assets/images/arroz.jpg",
    description: "Costa Rican rice pudding cooked with milk, sugar, and cinnamon.",
    ingredients: [
      "1 cup rice",
      "4 cups milk",
      "1/2 cup sugar",
      "1 cinnamon stick",
      "1 tsp vanilla extract"
    ],
    instructions: [
      "Cook rice in milk with cinnamon stick over medium heat.",
      "Add sugar and stir frequently until rice is tender and mixture thickens.",
      "Remove cinnamon stick, add vanilla extract, and serve warm or chilled."
    ]
  },
  {
    name: "Olla de Carne",
    diet: ["Non-Vegetarian", "Gluten-Free"],
    region: "Costa Rica",
    calories: 450,
    protein: 30,
    fat: 20,
    carbs: 35,
    image: "/assets/images/olla.jpg",
    description: "Hearty Costa Rican beef and vegetable stew with root vegetables and corn.",
    ingredients: [
      "300g beef, cubed",
      "2 cups beef broth",
      "1 carrot, chopped",
      "1 potato, chopped",
      "1 yucca piece, chopped",
      "1 corn on the cob, cut into pieces",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Brown beef in a pot, then add broth and simmer 30 minutes.",
      "Add vegetables and corn, continue simmering until tender.",
      "Season with salt and pepper and serve hot."
    ]
  },
  {
    name: "Patacones",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Costa Rica",
    calories: 200,
    protein: 2,
    fat: 10,
    carbs: 30,
    image: "/assets/images/patacones.jpg",
    description: "Twice-fried green plantains, crispy and salty, served as a snack or side dish.",
    ingredients: [
      "2 green plantains",
      "Oil for frying",
      "Salt to taste"
    ],
    instructions: [
      "Peel and slice plantains into 1-inch pieces.",
      "Fry plantains until golden, remove and flatten each piece.",
      "Fry again until crispy, sprinkle with salt, and serve."
    ]
  },
  {
    name: "Chifrijo",
    diet: ["Non-Vegetarian optional", "Gluten-Free"],
    region: "Costa Rica",
    calories: 350,
    protein: 20,
    fat: 15,
    carbs: 35,
    image: "/assets/images/chif.jpg",
    description: "Layered Costa Rican snack with rice, beans, pork, avocado, and tortilla chips.",
    ingredients: [
      "1 cup cooked rice",
      "1/2 cup cooked red beans",
      "100g cooked pork, diced",
      "1/2 avocado, diced",
      "Tortilla chips for serving",
      "Lime wedges"
    ],
    instructions: [
      "Layer rice and beans in a bowl or glass.",
      "Add pork and avocado on top.",
      "Serve with tortilla chips and a squeeze of lime."
    ]
  }
],

"Cuba": [
  {
    name: "Ropa Vieja",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "Cuba",
    calories: 450,
    protein: 30,
    fat: 15,
    carbs: 40,
    image: "/assets/images/ropa.jpg",
    description: "Shredded beef stew cooked in tomato sauce, onions, peppers, and spices, served with rice.",
    ingredients: [
      "300g flank steak",
      "1 onion, sliced",
      "1 bell pepper, sliced",
      "2 cloves garlic, minced",
      "1 cup tomato sauce",
      "1 tsp cumin",
      "1 tbsp olive oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Cook beef in water until tender, then shred.",
      "Heat olive oil, sauté onion, bell pepper, and garlic until soft.",
      "Add shredded beef, tomato sauce, and cumin. Simmer 15–20 minutes.",
      "Season with salt and pepper and serve with white rice."
    ]
  },
  {
    name: "Arroz con Pollo",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "Cuba",
    calories: 500,
    protein: 30,
    fat: 15,
    carbs: 55,
    image: "/assets/images/pollo.jpg",
    description: "Cuban-style chicken and rice dish cooked with vegetables, spices, and saffron or annatto.",
    ingredients: [
      "200g chicken pieces",
      "1 cup rice",
      "1/2 onion, chopped",
      "1/2 bell pepper, chopped",
      "1 tomato, chopped",
      "1 clove garlic, minced",
      "1 tsp saffron or annatto",
      "2 tbsp oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Heat oil and sauté onion, bell pepper, and garlic until soft.",
      "Add chicken and brown slightly.",
      "Add rice, tomato, saffron, and water to cover. Simmer until rice and chicken are cooked.",
      "Season with salt and pepper and serve hot."
    ]
  },
  {
    name: "Tostones",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Cuba",
    calories: 200,
    protein: 2,
    fat: 10,
    carbs: 30,
    image: "/assets/images/tones.jpg",
    description: "Twice-fried green plantains, crispy and savory, often served with garlic sauce.",
    ingredients: [
      "2 green plantains",
      "Oil for frying",
      "Salt to taste"
    ],
    instructions: [
      "Peel and slice plantains into 1-inch pieces.",
      "Fry plantains until lightly golden, remove and flatten each piece.",
      "Fry again until crispy, sprinkle with salt, and serve."
    ]
  },
  {
    name: "Picadillo",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "Cuba",
    calories: 400,
    protein: 25,
    fat: 15,
    carbs: 35,
    image: "/assets/images/pica.jpg",
    description: "Ground beef hash cooked with tomatoes, olives, raisins, and capers, served with rice.",
    ingredients: [
      "200g ground beef",
      "1/2 onion, chopped",
      "1 clove garlic, minced",
      "1/2 cup tomato sauce",
      "2 tbsp raisins",
      "2 tbsp green olives, chopped",
      "1 tsp capers",
      "2 tbsp oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Heat oil, sauté onion and garlic until fragrant.",
      "Add ground beef and cook until browned.",
      "Add tomato sauce, raisins, olives, and capers. Simmer 10–15 minutes.",
      "Season with salt and pepper and serve with white rice."
    ]
  },
  {
    name: "Yuca con Mojo",
    diet: ["Vegetarian optional", "Gluten-Free"],
    region: "Cuba",
    calories: 250,
    protein: 3,
    fat: 5,
    carbs: 50,
    image: "/assets/images/mojo.jpg",
    description: "Boiled cassava root served with a garlicky citrus sauce called mojo.",
    ingredients: [
      "300g yuca (cassava), peeled and cut into chunks",
      "3 cloves garlic, minced",
      "1/4 cup orange juice",
      "2 tbsp olive oil",
      "Salt to taste"
    ],
    instructions: [
      "Boil yuca in salted water until tender, about 20–25 minutes.",
      "In a small pan, heat olive oil, sauté garlic until fragrant, add orange juice to make mojo sauce.",
      "Pour sauce over yuca and serve warm."
    ]
  },
  {
    name: "Flan Cubano",
    diet: ["Vegetarian"],
    region: "Cuba",
    calories: 300,
    protein: 6,
    fat: 12,
    carbs: 40,
    image: "/assets/images/flan.jpg",
    description: "Classic Cuban caramel custard dessert, creamy and sweet.",
    ingredients: [
      "1 cup sugar",
      "4 eggs",
      "1 can sweetened condensed milk",
      "1 can evaporated milk",
      "1 tsp vanilla extract"
    ],
    instructions: [
      "Caramelize sugar in a pan and pour into a flan mold.",
      "Blend eggs, condensed milk, evaporated milk, and vanilla. Pour over caramel.",
      "Bake in a water bath at 180°C (350°F) for 50–60 minutes.",
      "Cool, invert onto a plate, and serve chilled."
    ]
  }
],

"Romania": [
  {
    name: "Sarmale",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "Romania",
    calories: 400,
    protein: 20,
    fat: 15,
    carbs: 45,
    image: "/assets/images/sarm.jpg",
    description: "Cabbage rolls stuffed with rice and minced pork or beef, slow-cooked in tomato sauce.",
    ingredients: [
      "500g minced pork or beef",
      "1 cup rice",
      "1 large cabbage",
      "1 onion, chopped",
      "1 cup tomato sauce",
      "1 tbsp oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Blanch cabbage leaves until soft.",
      "Mix minced meat, rice, onion, salt, and pepper.",
      "Wrap mixture in cabbage leaves and place in a pot.",
      "Pour tomato sauce over rolls, cover, and simmer 1–2 hours until cooked.",
      "Serve hot with sour cream."
    ]
  },
  {
    name: "Mămăligă",
    diet: ["Vegetarian", "Gluten-Free"],
    region: "Romania",
    calories: 200,
    protein: 5,
    fat: 2,
    carbs: 40,
    image: "/assets/images/mama.jpg",
    description: "Romanian cornmeal porridge, often served with cheese, sour cream, or meat stews.",
    ingredients: [
      "1 cup cornmeal",
      "4 cups water",
      "1 tsp salt"
    ],
    instructions: [
      "Bring water to a boil with salt.",
      "Gradually whisk in cornmeal, stirring continuously to avoid lumps.",
      "Cook over medium heat until thickened (about 15 minutes).",
      "Serve with cheese, sour cream, or as a side to stews."
    ]
  },
  {
    name: "Ciorbă de burtă",
    diet: ["Non-Vegetarian"],
    region: "Romania",
    calories: 350,
    protein: 25,
    fat: 15,
    carbs: 20,
    image: "/assets/images/de.jpg",
    description: "Traditional Romanian tripe soup with sour cream, vinegar, and garlic.",
    ingredients: [
      "500g beef tripe, cleaned and sliced",
      "1 onion, chopped",
      "2 carrots, sliced",
      "2 tbsp vinegar",
      "1 cup sour cream",
      "Salt and pepper to taste",
      "2 tbsp oil"
    ],
    instructions: [
      "Boil tripe until tender, then set aside.",
      "Sauté onion and carrots in oil, add to soup pot with tripe.",
      "Add water and simmer 30–40 minutes.",
      "Mix sour cream with a bit of hot soup, then stir in.",
      "Season with vinegar, salt, pepper, and garlic before serving."
    ]
  },
  {
    name: "Mititei (Mici)",
    diet: ["Non-Vegetarian", "Gluten-Free optional"],
    region: "Romania",
    calories: 300,
    protein: 25,
    fat: 20,
    carbs: 5,
    image: "/assets/images/mici.jpg",
    description: "Grilled Romanian skinless sausages made with a mix of beef, lamb, and spices.",
    ingredients: [
      "200g ground beef",
      "100g ground lamb",
      "1 tsp garlic, minced",
      "1 tsp baking soda",
      "1 tsp paprika",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Mix all ingredients and let rest for 1 hour.",
      "Shape into small sausages.",
      "Grill over medium heat until cooked through and slightly charred.",
      "Serve with mustard and bread."
    ]
  },
  {
    name: "Papanași",
    diet: ["Vegetarian"],
    region: "Romania",
    calories: 350,
    protein: 10,
    fat: 15,
    carbs: 50,
    image: "/assets/images/papa.jpg",
    description: "Romanian fried or boiled cheese donuts, typically served with sour cream and jam.",
    ingredients: [
      "250g cottage cheese or ricotta",
      "1 egg",
      "4 tbsp sugar",
      "6 tbsp flour",
      "Oil for frying",
      "Sour cream and fruit jam for topping"
    ],
    instructions: [
      "Mix cheese, egg, sugar, and flour to form a dough.",
      "Shape into small donuts with a hole in the center.",
      "Fry in hot oil until golden brown, or boil for a healthier version.",
      "Serve warm with sour cream and jam."
    ]
  },
  {
    name: "Cozonac",
    diet: ["Vegetarian"],
    region: "Romania",
    calories: 400,
    protein: 8,
    fat: 15,
    carbs: 60,
    image: "/assets/images/cozo.jpg",
    description: "Traditional Romanian sweet bread with nuts, cocoa, or Turkish delight, usually for holidays.",
    ingredients: [
      "500g flour",
      "200ml milk",
      "100g sugar",
      "50g butter",
      "2 eggs",
      "1 packet dry yeast",
      "Filling: walnuts, cocoa, or Turkish delight"
    ],
    instructions: [
      "Mix yeast with warm milk and a teaspoon of sugar, let rise 10 minutes.",
      "Combine flour, sugar, eggs, and butter, knead into a dough, let rise 1 hour.",
      "Roll dough, add filling, and shape into a loaf.",
      "Bake at 180°C (350°F) for 40–50 minutes until golden.",
      "Cool before slicing and serving."
    ]
  }
]






































  // ✅ Add other countries here following the same pattern:
  // China, Mexico, France, Pakistan, UK, Germany, Russia, South Korea, Canada, Singapore, Iran, Ireland, UAE, Turkey, etc.
};

// Flatten all recipes into a single array for insertion
const recipes = Object.values(recipesByCountry).flat();

const seedRecipes = async () => {
  try {
    await Recipe.deleteMany({});
    console.log("✅ Deleted all existing recipes");

    await Recipe.insertMany(recipes);
    console.log(`✅ Inserted ${recipes.length} recipes successfully`);

    mongoose.connection.close();
    console.log("✅ Database connection closed");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedRecipes();
