// backend/createTestUser.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

// Replace with your MongoDB URI
const MONGO_URI = "mongodb://127.0.0.1:27017/globalwellness";

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error(err));

const createTestUser = async () => {
  try {
    const existing = await User.findOne({ email: "user@example.com" });
    if (existing) {
      console.log("Test user already exists");
      return process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("user123", 10);

    const user = new User({
      name: "Test User",
      email: "user@example.com",
      password: hashedPassword,
      role: "user",
    });

    await user.save();
    console.log("Test user created: user@example.com / user123");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

createTestUser();
