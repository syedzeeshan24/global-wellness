// checkUsers.js
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User"); // Make sure path is correct

mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log("MongoDB connected");
    const users = await User.find({});
    console.log("Users found:", users);
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
