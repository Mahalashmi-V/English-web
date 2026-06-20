import express from "express";
import Word from "../models/word.js";

const router = express.Router();

// Get a random Word of the Day
router.get("/word-of-the-day", async (req, res) => {
  try {
    const count = await Word.countDocuments();
    if (count === 0) {
      // Fallback in case database is empty or not seeded yet
      return res.json({
        word: "Eloquent",
        meaning: "Fluent or persuasive in speaking or writing.",
        example: "His eloquent speech moved the entire audience."
      });
    }
    const randomIndex = Math.floor(Math.random() * count);
    const wordObj = await Word.findOne().skip(randomIndex);
    if (!wordObj) {
      return res.status(404).json({ message: "No word found" });
    }
    res.json({
      word: wordObj.word,
      meaning: wordObj.definition,
      example: wordObj.exampleSentence
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
