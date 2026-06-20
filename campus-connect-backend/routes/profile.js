import express from "express";
import User from "../models/User.js";

const router = express.Router();

/* ---------------- GET PROFILE ---------------- */
router.get("/profile", async (req, res) => {
  try {
    let user = await User.findOne();

    // Create user if not exists
    if (!user) {
      user = await User.create({
        name: "User",
        email: "",
        profileCompleted: false,
      });
    }

    res.json(user);
  } catch (err) {
    console.error("Profile fetch error:", err);
    res.status(500).json({ error: "Profile fetch failed", message: err.message });
  }
});

/* ---------------- UPDATE PROFILE ---------------- */
router.post("/profile", async (req, res) => {
  try {
    let user = await User.findOne();

    if (!user) {
      // Create user if missing
      user = new User(req.body);
    } else {
      // Update only profile fields (SAFE)
      user.name = req.body.name ?? user.name;
      user.email = req.body.email ?? user.email;
      user.image = req.body.image ?? user.image;
      user.profileCompleted = true;
    }

    await user.save();
    res.json(user);
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ error: "Profile update failed", message: err.message });
  }
});

/* ---------------- GET STREAKS ---------------- */
router.get("/streaks", async (req, res) => {
  try {
    let user = await User.findOne();

    // Ensure user exists
    if (!user) {
      user = await User.create({});
    }

    res.json(user.streaks);
  } catch (err) {
    console.error("Streak fetch error:", err);
    res.status(500).json({ error: "Streak fetch failed", message: err.message });
  }
});

export default router; // ✅ REQUIRED
