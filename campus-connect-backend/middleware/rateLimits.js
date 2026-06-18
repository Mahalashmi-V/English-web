import rateLimit from "express-rate-limit";

export const aiLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000, // 1 day
  max: 30, // 30 AI calls per day per IP
  message: "Daily AI limit reached. Try tomorrow."
});
