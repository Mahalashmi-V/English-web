import mongoose from 'mongoose';

const DailyReadingSchema = new mongoose.Schema({
    title: { type: String, required: true },
    passage: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
    questions: [{
        questionText: String,
        options: [String],
        correctAnswer: String // Stores the text of the correct option
    }],
    dateAdded: { type: Date, default: Date.now }
});

// 1. Define the model variable
const DailyReading = mongoose.model('DailyReading', DailyReadingSchema);

// 2. Now you can export it
export default DailyReading;