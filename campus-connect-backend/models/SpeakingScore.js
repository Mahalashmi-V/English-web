import mongoose from 'mongoose';

const SpeakingScoreSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userTranscript: { type: String, required: true },
    aiFeedback: { type: String },
    score: { type: Number, min: 0, max: 100 },
    timestamp: { type: Date, default: Date.now }
});

const SpeakingScore = mongoose.model('SpeakingScore', SpeakingScoreSchema);
export default SpeakingScore;
