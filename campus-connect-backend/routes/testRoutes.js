import express from 'express';
import TestResult from '../models/TestResult.js';

const router = express.Router();

// --- SAVE TEST RESULT ---
router.post('/save', async (req, res) => {
    try {
        const { userId, score, totalQuestions, categoryScores, iqLevel, timeTaken } = req.body;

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
        res.status(500).json({ message: err.message });
    }
});

// --- GET USER TEST HISTORY ---
router.get('/history', async (req, res) => {
    try {
        const { userId } = req.query;
        const history = await TestResult.find({ userId }).sort({ date: -1 });
        res.status(200).json(history);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
