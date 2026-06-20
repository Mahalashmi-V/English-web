import express from "express";
import { getAIChatReply } from "../services/OpenRouter.js";
import asyncHandler from "../utils/asyncHandler.js";
import { sendError } from "../utils/errorResponse.js";

const router = express.Router();

router.post("/chat", asyncHandler(async (req, res) => {
  const { messages, situation, mode } = req.body;

  console.log("CHAT REQUEST:", { messages, situation, mode });

  const reply = await getAIChatReply({ messages, situation, mode });

  console.log("CHAT REPLY:", reply);

  res.json({ reply });
}));

export default router;
