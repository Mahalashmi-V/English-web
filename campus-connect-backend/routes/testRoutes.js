import express from 'express';
import TestResult from '../models/TestResult.js';

const router = express.Router();

// --- SAVE TEST RESULT ---
router.post('/save', async (req, res) => {
    try {
        const { userId, score, totalQuestions, categoryScores, iqLevel, timeTaken } = req.body;

        if (!userId || typeof userId !== 'string') {
            return res.status(400).json({ message: "userId is required" });
        }
        if (typeof score !== 'number' || typeof totalQuestions !== 'number') {
            return res.status(400).json({ message: "score and totalQuestions must be numbers" });
        }

        const result = new TestResult({
            userId,
            score,
            totalQuestions,
            categoryScores,
            iqLevel,
            timeTaken
        });

        await result.save();
        res.status(200).json({ message: "Test result saved successfully!", result });
    } catch (err) {
        console.error("Test save error:", err.message);
        res.status(500).json({ message: "Failed to save test result" });
    }
});

// --- GET USER TEST HISTORY ---
router.get('/history', async (req, res) => {
    try {
        const { userId } = req.query;
        if (!userId || typeof userId !== 'string') {
            return res.status(400).json({ message: "userId query parameter is required" });
        }
        const history = await TestResult.find({ userId: String(userId) }).sort({ date: -1 });
        res.status(200).json(history);
    } catch (err) {
        console.error("Test history error:", err.message);
        res.status(500).json({ message: "Failed to fetch test history" });
    }
});

export default router;
