import express from "express";
import DailyReading from "../models/DailyReading.js";

const router = express.Router();

// GET all reading passages
router.get("/", async (req, res) => {
  try {
    const passages = await DailyReading.find();
    res.json(passages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new passage (for Admin use)
router.post("/add", async (req, res) => {
  const passage = new DailyReading(req.body);
  try {
    const newPassage = await passage.save();
    res.status(201).json(newPassage);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;