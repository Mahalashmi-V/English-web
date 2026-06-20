import express from "express";
import { getAIChatReply } from "../services/OpenRouter.js";

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const { messages, situation, mode } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "messages array is required" });
    }
    if (!situation || typeof situation !== "string") {
      return res.status(400).json({ error: "situation string is required" });
    }

    const reply = await getAIChatReply({
      messages,
      situation,
      mode,
    });

    res.json({ reply });
  } catch (error) {
    console.error("Chatbot error:", error.message);
    res.status(500).json({ error: "Chatbot service unavailable" });
  }
});

export default router;
