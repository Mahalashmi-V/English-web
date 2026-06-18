import mongoose from 'mongoose';

const WordSchema = new mongoose.Schema({
    word: { type: String, required: true, unique: true },
    definition: { type: String, required: true },
    exampleSentence: { type: String },
    category: { type: String }, // e.g., 'Exams', 'Business', 'Daily'
    synonyms: [String]
});

// 1. Define the model
const Word = mongoose.model('Word', WordSchema);

// 2. Export it using ES Module syntax
export default Word;