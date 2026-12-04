
const mongoose = require("mongoose");
const Conversation = require("../models/Conversation");
const Message = require("../models/Message");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const findMembership = async (conversationId, userId) => {
  if (!isValidId(conversationId)) return null;

  return Conversation.findOne({ _id: conversationId,participants: userId,
  });
};

const getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.userId,
    })
      .populate("participants", "name email")
      .sort({ updatedAt: -1 })
      .lean();

    const result = await Promise.all(
      conversations.map(async (conversation) => {
        const otherUser = conversation.participants.find(
          (participant) =>
            participant._id.toString() !== req.userId.toString()
        );

        const [latestMessage, unreadCount] = await Promise.all([
          Message.findOne({
            conversation: conversation._id,
          })
            .populate("sender", "name email")
            .sort({ createdAt: -1 })
            .lean(),

          Message.countDocuments({
            conversation: conversation._id,
            sender: { $ne: req.userId },
            readAt: null,
          }),
        ]);

        return {
          ...conversation,
          otherUser: otherUser || null,
          latestMessage: latestMessage || null,
          unreadCount,
        };
      })
    );

    return res.json({ conversations: result });
  } catch (error) {
    console.error("Get conversations error:", error);
    return res.status(500).json({
      message: "Unable to load conversations",
    });
  }
};
const getMessages = async (req, res) => {
  try {
    const conversation = await findMembership(
      req.params.conversationId, req.userId);

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found",});
    }

    await Message.updateMany(
      {
        conversation: conversation._id,
        sender: { $ne: req.userId },
        receivedAt: null,
      },
      {
        $set: { receivedAt: new Date() },
      }
    );

    const messages = await Message.find({
      conversation: conversation._id,
    })
      .populate("sender", "name email")
      .sort({ createdAt: 1 })
      .lean();

    return res.json({ messages });
  } catch (error) {
    console.error("Get messages error:", error);
    return res.status(500).json({
      message: "Unable to load messages",
    });
  }
};

const sendMessage = async (req, res) => {
  try {
    const content =
      typeof req.body?.content === "string"
        ? req.body.content.trim()
        : "";

    if (!content) {
      return res.status(400).json({
        message: "Message cannot be empty",
      });
    }

    if (content.length > 5000) {
      return res.status(400).json({
        message: "Message is too long",
      });
    }

    const conversation = await findMembership(
      req.params.conversationId,
      req.userId
    );

    if (!conversation) {
      return res.status(404).json({
        message: "Conversation not found",
      });
    }

    const message = await Message.create({
      conversation: conversation._id,
      sender: req.userId,
      content,
      sentAt: new Date(),
    });

    conversation.updatedAt = new Date();
    await conversation.save();

    const populatedMessage = await Message.findById(message._id)
      .populate("sender", "name email")
      .lean();

    return res.status(201).json({
      message: populatedMessage,
    });
  } catch (error) {
    console.error("Send message error:", error);
    return res.status(500).json({
      message: "Unable to send message",
    });
  }
};

const markMessagesRead = async (req, res) => {
  try {
    const conversation = await findMembership(
      req.params.conversationId,
      req.userId
    );

    if (!conversation) {
      return res.status(404).json({
        message: "Conversation not found",
      });
    }

    const incomingFilter = {
      conversation: conversation._id,
      sender: { $ne: req.userId },
    };

    const now = new Date();

    await Message.updateMany(
      {
        ...incomingFilter,
        receivedAt: null,
      },
      {
        $set: { receivedAt: now },
      }
    );

    const result = await Message.updateMany(
      {
        ...incomingFilter,
        readAt: null,
      },
      {
        $set: { readAt: now },
      }
    );

    return res.json({
      message: "Messages marked as read",
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    console.error("Mark read error:", error);
    return res.status(500).json({
      message: "Unable to mark messages as read",
    });
  }
};

module.exports = {
  getConversations,
  getMessages,
  sendMessage,
  markMessagesRead,
};
