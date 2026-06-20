import express from 'express';
import SpeakingSession from '../models/SpeakingSession.js';
import asyncHandler from '../utils/asyncHandler.js';
import { historyHandler } from '../utils/queryHistory.js';

const router = express.Router();

// --- ANALYZE SPEAKING ---
router.post('/analyze', asyncHandler(async (req, res) => {
    const { userId, transcript, level, topic } = req.body;

    const accuracy = Math.floor(Math.random() * 4) + 6;
    const fluency = Math.floor(Math.random() * 5) + 5;
    const communication = Math.floor(Math.random() * 3) + 7;

    const grammarCorrections = [
        "Consider using 'more efficiently' instead of 'more efficient'.",
        "Try to vary your vocabulary when describing complex processes."
    ].slice(0, Math.floor(Math.random() * 3));

    const feedback = "Great job! Your pronunciation is clear. Focus on maintaining a steady pace to improve fluency.";

    const session = new SpeakingSession({
        userId,
        topic,
        level,
        transcript,
        scores: { accuracy, fluency, communication },
        grammarCorrections,
        feedback
    });

    await session.save();
    res.status(200).json(session);
}));

// --- GET HISTORY ---
router.get('/history', asyncHandler(historyHandler(SpeakingSession, 'date', 1)));

export default router;
