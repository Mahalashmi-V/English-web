import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendError } from '../utils/errorResponse.js';

const router = express.Router();

// --- SIGNUP ROUTE ---
router.post('/signup', asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return sendError(res, 400, "User already exists");

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
        username,
        email,
        password: hashedPassword
    });

    await newUser.save();
    res.status(201).json({ message: "Student registered successfully!" });
}));

// --- LOGIN ROUTE ---
router.post('/login', asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return sendError(res, 404, "User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return sendError(res, 400, "Invalid credentials");

    res.status(200).json({
        message: "Login successful",
        user: {
            id: user._id,
            username: user.username,
            role: user.role
        }
    });
}));

// --- GET ALL USERS ROUTE (For Leaderboard) ---
router.get('/users', asyncHandler(async (req, res) => {
    const users = await User.find({}, '-password').sort({ createdAt: -1 });
    res.status(200).json(users);
}));

export default router;
