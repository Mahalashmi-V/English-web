import express from "express";
import { getAIChatReply } from "../services/OpenRouter.js";

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const { messages, situation, mode } = req.body;

    if (!messages || !Array.isArray(messages) || !situation || !mode) {
      return res.status(400).json({ error: "messages (array), situation, and mode are required" });
    }

    console.log("📩 CHAT REQUEST:", {
      messages,
      situation,
      mode,
    });

    const reply = await getAIChatReply({
      messages,
      situation,
      mode,
    });

    console.log("🤖 CHAT REPLY:", reply);

    res.json({ reply });
  } catch (error) {
    console.error("❌ OPENROUTER ERROR:");
    console.error(error?.response?.data || error.message);

    res.status(500).json({
      error: "Chatbot failed",
      details: error?.response?.data || error.message,
    });
  }
});

export default router;
