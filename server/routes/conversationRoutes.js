
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const { getConversations,getMessages, sendMessage, markMessagesRead,} = require("../controllers/conversationController");

const router = express.Router();

router.use(authMiddleware);

router.get("/", getConversations);
router.get("/:conversationId/messages", getMessages);
router.post("/:conversationId/messages", sendMessage);
router.patch("/:conversationId/read", markMessagesRead);

module.exports = router;
