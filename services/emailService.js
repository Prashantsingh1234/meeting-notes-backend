import nodemailer from "nodemailer";

export const sendSummaryEmail = async (recipients, summary) => {
  let transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true, // use SSL
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: `"Meeting Notes" <${process.env.EMAIL_USER}>`,
    to: recipients,  // comma separated emails are allowed
    subject: "Your Meeting Summary",
    text: summary
  });
};
