import express from 'express';
import SpeakingSession from '../models/SpeakingSession.js';

const router = express.Router();

// --- ANALYZE SPEAKING (Mock logic for now, could integrate with AI later) ---
router.post('/analyze', async (req, res) => {
    try {
        const { userId, transcript, level, topic } = req.body;

        if (!userId || typeof userId !== 'string') {
            return res.status(400).json({ message: "userId is required" });
        }
        if (!topic || typeof topic !== 'string') {
            return res.status(400).json({ message: "topic is required" });
        }
        if (!level || typeof level !== 'string') {
            return res.status(400).json({ message: "level is required" });
        }

        // Simulate AI analysis
        const accuracy = Math.floor(Math.random() * 4) + 6; // 6-10
        const fluency = Math.floor(Math.random() * 5) + 5; // 5-10
        const communication = Math.floor(Math.random() * 3) + 7; // 7-10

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
    } catch (err) {
        console.error("Speaking analysis error:", err.message);
        res.status(500).json({ message: "Analysis failed" });
    }
});

// --- GET HISTORY ---
router.get('/history', async (req, res) => {
    try {
        const { userId } = req.query;
        if (!userId || typeof userId !== 'string') {
            return res.status(400).json({ message: "userId query parameter is required" });
        }
        const history = await SpeakingSession.find({ userId: String(userId) }).sort({ date: 1 });
        res.status(200).json(history);
    } catch (err) {
        console.error("Speaking history error:", err.message);
        res.status(500).json({ message: "Failed to fetch history" });
    }
});

export default router;
