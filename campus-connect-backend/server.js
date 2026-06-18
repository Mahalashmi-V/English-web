import dotenv from "dotenv";
dotenv.config({ override: true });
import express from "express";
import mongoose from "mongoose";
import cors from "cors"; // Add this to allow your Frontend (React) to talk to the Backend

// Import your route files (we will create these next)
import readingRoutes from "./routes/readingRoutes.js";
import authRoutes from './routes/authRoutes.js';
import chatbotRoutes from './routes/chatbotRoutes.js';
import speakingRoutes from './routes/speakingRoutes.js';
import testRoutes from './routes/testRoutes.js';
import wordRoutes from './routes/wordRoutes.js';

const app = express();
app.use(express.json());
app.use(cors()); // Enable Cross-Origin Resource Sharing

// API Routes
app.use("/api/readings", readingRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/speaking', speakingRoutes);
app.use('/api/test', testRoutes);
app.use('/api', chatbotRoutes);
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