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
  try {
    const passage = new DailyReading(req.body);
    const newPassage = await passage.save();
    res.status(201).json(newPassage);
  } catch (err) {
    const status = err.name === "ValidationError" ? 400 : 500;
    res.status(status).json({ message: err.message });
  }
});

export default router;