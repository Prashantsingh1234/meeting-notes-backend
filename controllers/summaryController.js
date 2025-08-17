import { summarizeWithAI } from "../services/aiService.js";

export const generateSummary = async (req, res) => {
  try {
    const { transcript, prompt } = req.body;
    const summary = await summarizeWithAI(transcript, prompt);
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
