import express from "express";
import DailyReading from "../models/DailyReading.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = express.Router();

// GET all reading passages
router.get("/", asyncHandler(async (req, res) => {
  const passages = await DailyReading.find();
  res.json(passages);
}));

// POST a new passage (for Admin use)
router.post("/add", asyncHandler(async (req, res) => {
  const passage = new DailyReading(req.body);
  const newPassage = await passage.save();
  res.status(201).json(newPassage);
}));

export default router;
