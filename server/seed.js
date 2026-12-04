require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");

const seedUsers = async () => {
  try {
    
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    
    const hashedPassword = await bcrypt.hash("demo1234", 10);

    
    const users = [
      {
        name: "Narvadesh",
        email: "narvadesh@example.com",
        password: hashedPassword,
      },
      {
        name: "Rishabh",
        email: "rishabh@example.com",
        password: hashedPassword,
      },
    ];

    for (const userData of users) {
      await User.findOneAndUpdate(
  { email: userData.email },
  { $set: userData },
  { upsert: true, new: true }
);
    }

    console.log("Two demo users seeded successfully");

    console.log("1. narvadesh@example.com");
    console.log("2. rishabh@example.com");

  } catch (error) {
    console.error("Seeding failed:", error);
  } finally {
    await mongoose.disconnect();
  }
};

seedUsers();
