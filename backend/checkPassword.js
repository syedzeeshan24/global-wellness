require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User"); // make sure the path is correct

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch((err) => console.error(err));

const testPassword = async () => {
  try {
    const email = "admin@example.com";       // admin email
    const plainPassword = "admin123";        // password you want to test

    const user = await User.findOne({ email });
    if (!user) {
      console.log("User not found");
      process.exit(0);
    }

    console.log("User found:", user.email);
    console.log("Stored hashed password:", user.password);

    const isMatch = await bcrypt.compare(plainPassword, user.password);
    console.log("Password match result:", isMatch);

    if (isMatch) {
      console.log("✅ Password matches!");
    } else {
      console.log("❌ Password does NOT match!");
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

testPassword();
