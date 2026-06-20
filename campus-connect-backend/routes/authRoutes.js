import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

const router = express.Router();

// --- SIGNUP ROUTE ---
router.post('/signup', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Input validation
        if (!username || typeof username !== 'string' || username.trim().length < 2) {
            return res.status(400).json({ message: "Username must be at least 2 characters" });
        }
        if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ message: "Valid email is required" });
        }
        if (!password || typeof password !== 'string' || password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        // 1. Check if user already exists
        const existingUser = await User.findOne({ email: String(email) });
        if (existingUser) return res.status(400).json({ message: "User already exists" });

        // 2. Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Create user with the HASHED password
        const newUser = new User({ 
            username, 
            email, 
            password: hashedPassword 
        });

        await newUser.save();
        res.status(201).json({ message: "Student registered successfully!" });
    } catch (err) {
        console.error("Signup error:", err.message);
        res.status(500).json({ message: "Registration failed" });
    }
});

// --- LOGIN ROUTE ---
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Input validation
        if (!email || typeof email !== 'string') {
            return res.status(400).json({ message: "Valid email is required" });
        }
        if (!password || typeof password !== 'string') {
            return res.status(400).json({ message: "Password is required" });
        }

        // 1. Find user by email
        const user = await User.findOne({ email: String(email) });
        if (!user) return res.status(404).json({ message: "User not found" });

        // 2. Compare entered password with hashed password in DB
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        // 3. Success (For now, sending user info back. Later we can add JWT)
        res.status(200).json({ 
            message: "Login successful", 
            user: { 
                id: user._id, 
                username: user.username, 
                role: user.role 
            } 
        });
    } catch (err) {
        console.error("Login error:", err.message);
        res.status(500).json({ message: "Login failed" });
    }
});

// --- GET ALL USERS ROUTE (For Leaderboard) ---
router.get('/users', async (req, res) => {
    try {
        const users = await User.find({}, '-password').sort({ createdAt: -1 }); // exclude password
        res.status(200).json(users);
    } catch (err) {
        console.error("Users fetch error:", err.message);
        res.status(500).json({ message: "Failed to fetch users" });
    }
});

export default router;