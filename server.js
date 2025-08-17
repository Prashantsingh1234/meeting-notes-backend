import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import summaryRoutes from "./routes/summary.js";
import emailRoutes from "./routes/email.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/summary", summaryRoutes);
app.use("/api/email", emailRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
