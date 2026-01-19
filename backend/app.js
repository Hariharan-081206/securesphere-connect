import express from "express";
import cors from "cors";

import complaintRoutes from "./routes/complientroutes.js";
import authRoutes from "./routes/authroutes.js";
import connectDB from "./config/db.js";

const app = express();

// Connect to Database
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/complaints", complaintRoutes);
app.use("/api/auth", authRoutes);

export default app;
