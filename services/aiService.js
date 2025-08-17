import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const summarizeWithAI = async (transcript, prompt) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // ✅ Custom instructions for meeting summary
    const customInstructions = `
      You are an AI meeting assistant. Summarize the meeting transcript clearly and concisely.
      Follow this structure:
      1. **Meeting Overview**: 2–3 sentences describing the purpose and main discussion.
      2. **Key Discussion Points**: Bullet points of the major topics covered.
      3. **Decisions Made**: List of important decisions or agreements.
      4. **Action Items**: Tasks assigned with responsible persons (if mentioned).
      5. **Next Steps / Follow-ups**: Future tasks, deadlines, or pending items.
      Keep the summary professional, easy to skim, and avoid unnecessary repetition.
    `;

    const result = await model.generateContent(
      `${customInstructions}\n\nAdditional User Prompt: ${prompt}\n\nTranscript:\n${transcript}`
    );

    return result.response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate summary");
  }
};
