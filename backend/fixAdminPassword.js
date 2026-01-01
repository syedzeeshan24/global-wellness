require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User"); // make sure path is correct

const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const fixAdminPassword = async () => {
  try {
    // Find admin
    let admin = await User.findOne({ email: "admin@example.com" });

    if (!admin) {
      console.log("Admin does not exist, creating...");
      const hashedPassword = await bcrypt.hash("admin123", 10);
      admin = new User({
        name: "Admin",
        email: "admin@example.com",
        password: hashedPassword,
        role: "admin"
      });
      await admin.save();
      console.log("Admin created with password admin123 ✅");
    } else {
      // Overwrite password with correct hash
      const hashedPassword = await bcrypt.hash("admin123", 10);
      admin.password = hashedPassword;
      await admin.save();
      console.log("Admin password reset to admin123 ✅");
    }

    // Test password immediately
    const isMatch = await bcrypt.compare("admin123", admin.password);
    console.log("Password match:", isMatch); // should be true

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

fixAdminPassword();
