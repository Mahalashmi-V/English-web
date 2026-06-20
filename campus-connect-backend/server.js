import dotenv from "dotenv";
dotenv.config({ override: true });
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import { aiLimiter } from "./middleware/rateLimits.js";

import readingRoutes from "./routes/readingRoutes.js";
import authRoutes from './routes/authRoutes.js';
import chatbotRoutes from './routes/chatbotRoutes.js';
import speakingRoutes from './routes/speakingRoutes.js';
import testRoutes from './routes/testRoutes.js';
import wordRoutes from './routes/wordRoutes.js';

const app = express();

// Security headers
app.use(helmet());

// Body size limit to prevent payload-based DoS
app.use(express.json({ limit: "1mb" }));

// CORS: restrict to known origins (configure via ALLOWED_ORIGINS env var)
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:5173")
  .split(",")
  .map(o => o.trim());
app.use(cors({
  origin(origin, callback) {
    // Allow requests with no origin (mobile apps, curl, server-to-server)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
}));

// API Routes
app.use("/api/readings", readingRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/speaking', speakingRoutes);
app.use('/api/test', testRoutes);
app.use('/api', aiLimiter, chatbotRoutes);
app.use('/api', wordRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("English Learning API is running 🚀");
});

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});