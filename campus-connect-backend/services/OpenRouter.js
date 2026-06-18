import dotenv from "dotenv";
dotenv.config({ override: true });
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:5173",
    "X-Title": "EnglishPro Campus Connect",
  }
});

const MODEL_CHAT = "openrouter/free";

export async function getAIChatReply({ messages, situation, mode }) {
  try {
    const stream = await openai.chat.completions.create({
      model: MODEL_CHAT,
      messages: [
        { role: "system", content: `You are a friendly English practice chatbot. The current conversation situation is: ${situation}. The user mode is: ${mode}. Respond warmly, correctly, and helpfully to practice their English.` },
        ...messages,
      ],
      stream: true,
    });

    let reply = "";
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) reply += content;
    }

    return reply;
  } catch (error) {
    console.error("Chatbot Error:", error.message);
    return "Sorry, something went wrong. " + error.message;
  }
}

export default openai;
