import express from "express";
import asyncHandler from "../utils/asyncHandler.js";
import { findOrCreateUser } from "../utils/findOrCreateUser.js";

const router = express.Router();

/* ---------------- GET PROFILE ---------------- */
router.get("/profile", asyncHandler(async (req, res) => {
  const user = await findOrCreateUser();
  res.json(user);
}));

/* ---------------- UPDATE PROFILE ---------------- */
router.post("/profile", asyncHandler(async (req, res) => {
  let user = await findOrCreateUser();

  user.name = req.body.name ?? user.name;
  user.email = req.body.email ?? user.email;
  user.image = req.body.image ?? user.image;
  user.profileCompleted = true;

  await user.save();
  res.json(user);
}));

/* ---------------- GET STREAKS ---------------- */
router.get("/streaks", asyncHandler(async (req, res) => {
  const user = await findOrCreateUser();
  res.json(user.streaks);
}));

export default router;
