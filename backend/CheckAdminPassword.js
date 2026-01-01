require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const checkPassword = async () => {
  const admin = await User.findOne({ email: "admin@example.com" });
  const isMatch = await bcrypt.compare("admin123", admin.password);
  console.log("Password match:", isMatch);
  process.exit(0);
};

checkPassword();
