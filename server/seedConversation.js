require("dotenv").config();

const mongoose = require("mongoose");
const User = require("./models/User");
const Conversation = require("./models/Conversation");

const seedConversation = async () => {
  try {
    
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    
    const narvadesh = await User.findOne({
      email: "narvadesh@example.com",
    });

    const rishabh = await User.findOne({
      email: "rishabh@example.com",
    });

    
    if (!narvadesh || !rishabh) {
      throw new Error("Seed users not found. Run node seed.js first.");
    }

    
    const pairKey = [
      narvadesh._id.toString(),
      rishabh._id.toString(),
    ]
      .sort()
      .join("_");

    
    const conversation = await Conversation.findOneAndUpdate(
      { pairKey },
      {
        $set: {
          participants: [narvadesh._id, rishabh._id],
          pairKey,
        },
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    );

    console.log("Conversation created successfully!");
    console.log("Conversation ID:", conversation._id);
    console.log("Participants: Narvadesh and Rishabh");
  } catch (error) {
    console.error("Error creating conversation:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedConversation();