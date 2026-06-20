import express from 'express';
import TestResult from '../models/TestResult.js';
import asyncHandler from '../utils/asyncHandler.js';
import { historyHandler } from '../utils/queryHistory.js';

const router = express.Router();

// --- SAVE TEST RESULT ---
router.post('/save', asyncHandler(async (req, res) => {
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
}));

// --- GET USER TEST HISTORY ---
router.get('/history', asyncHandler(historyHandler(TestResult, 'date', -1)));

export default router;
