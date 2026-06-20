import express from "express";
import DailyReading from "../models/DailyReading.js";

const router = express.Router();

// GET all reading passages
router.get("/", async (req, res) => {
  try {
    const passages = await DailyReading.find();
    res.json(passages);
  } catch (err) {
    console.error("Readings fetch error:", err.message);
    res.status(500).json({ message: "Failed to fetch readings" });
  }
});

// POST a new passage (for Admin use)
router.post("/add", async (req, res) => {
  try {
    const { title, passage, difficulty, questions } = req.body;

    if (!title || typeof title !== 'string') {
      return res.status(400).json({ message: "title is required" });
    }
    if (!passage || typeof passage !== 'string') {
      return res.status(400).json({ message: "passage text is required" });
    }
    if (!difficulty || !['Easy', 'Medium', 'Hard'].includes(difficulty)) {
      return res.status(400).json({ message: "difficulty must be Easy, Medium, or Hard" });
    }

    const newPassage = new DailyReading({ title, passage, difficulty, questions });
    await newPassage.save();
    res.status(201).json(newPassage);
  } catch (err) {
    console.error("Reading add error:", err.message);
    res.status(500).json({ message: "Failed to add passage" });
  }
});

export default router;