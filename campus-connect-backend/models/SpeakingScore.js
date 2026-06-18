const mongoose = require('mongoose');

const SpeakingScoreSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userTranscript: { type: String, required: true }, // What the user said
    aiFeedback: { type: String }, // The grammar/fluency feedback from AI
    score: { type: Number, min: 0, max: 100 },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SpeakingScore', SpeakingScoreSchema);