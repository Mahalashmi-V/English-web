import mongoose from 'mongoose';

const SpeakingSessionSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    topic: { type: String, required: true },
    level: { type: String, required: true },
    transcript: { type: String },
    scores: {
        accuracy: { type: Number, default: 0 },
        fluency: { type: Number, default: 0 },
        communication: { type: Number, default: 0 }
    },
    grammarCorrections: [{ type: String }],
    feedback: { type: String },
    date: { type: Date, default: Date.now }
});

const SpeakingSession = mongoose.model('SpeakingSession', SpeakingSessionSchema);
export default SpeakingSession;
