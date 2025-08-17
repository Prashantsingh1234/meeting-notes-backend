import { sendSummaryEmail } from "../services/emailService.js";

export const sendEmail = async (req, res) => {
  try {
    const { recipients, summary } = req.body;

    if (!recipients || !summary) {
      return res.status(400).json({ error: "Recipients and summary are required" });
    }

    await sendSummaryEmail(recipients, summary);
    res.json({ message: "Email sent successfully!" });
  } catch (err) {
    console.error("Email Error:", err);
    res.status(500).json({ error: err.message });
  }
};
