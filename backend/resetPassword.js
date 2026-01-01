const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User"); // make sure this path is correct

const userEmail = "123@gmail.com"; // the email to reset
const newPassword = "123456";      // new password you want

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("MongoDB connection error:", err));

(async () => {
  try {
    const user = await User.findOne({ email: userEmail });
    if (!user) {
      console.log("User not found!");
      process.exit();
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    console.log(`Password for ${userEmail} has been reset successfully!`);
    process.exit();
  } catch (err) {
    console.error("Error resetting password:", err);
    process.exit(1);
  }
})();
