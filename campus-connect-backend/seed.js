import mongoose from "mongoose";
import dotenv from "dotenv";
import DailyReading from "./models/DailyReading.js";
import Word from "./models/word.js";

dotenv.config();

const sampleReadings = [
  {
    title: "The Future of AI",
    passage: "Artificial Intelligence is transforming the way we work and learn. While some fear job loss, others see it as a tool for creativity.",
    difficulty: "Medium",
    questions: [
      {
        questionText: "What is a major concern regarding AI mentioned in the text?",
        options: ["Job loss", "Travel speed", "Food safety", "Climate change"],
        correctAnswer: "Job loss"
      }
    ]
  },
  {
    title: "Healthy Habits",
    passage: "Drinking water and getting eight hours of sleep are essential for peak mental performance.",
    difficulty: "Easy",
    questions: [
      {
        questionText: "How many hours of sleep are recommended?",
        options: ["5 hours", "8 hours", "10 hours", "12 hours"],
        correctAnswer: "8 hours"
      }
    ]
  }
];

const sampleWords = [
  {
    word: "Eloquent",
    definition: "Fluent or persuasive in speaking or writing.",
    exampleSentence: "His eloquent speech moved the entire audience.",
    category: "Exams"
  },
  {
    word: "Resilient",
    definition: "Able to withstand or recover quickly from difficult conditions.",
    exampleSentence: "The community was resilient after the storm.",
    category: "Daily"
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("🌱 Connected to MongoDB for seeding...");

    // Clear existing data to avoid duplicates
    await DailyReading.deleteMany({});
    await Word.deleteMany({});

    // Insert new data
    await DailyReading.insertMany(sampleReadings);
    await Word.insertMany(sampleWords);

    console.log("✅ Database Seeded Successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
};

seedDB();