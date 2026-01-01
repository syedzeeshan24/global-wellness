// resetAdmin.js
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const resetPassword = async () => {
  try {
    const admin = await User.findOne({ email: "admin@example.com" });
    if (!admin) return console.log("Admin not found!");

    const hashed = await bcrypt.hash("admin123", 10);
    admin.password = hashed;
    await admin.save();

    console.log("Admin password reset successfully ✅");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

resetPassword();
