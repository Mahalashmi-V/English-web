import mongoose from 'mongoose';

const TestResultSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    categoryScores: {
        vocabulary: Number,
        reading: Number,
        speaking: Number,
        grammar: Number
    },
    iqLevel: { type: String }, // Calculated level based on score
    timeTaken: { type: Number }, // in seconds
    date: { type: Date, default: Date.now }
});

const TestResult = mongoose.model('TestResult', TestResultSchema);
export default TestResult;
