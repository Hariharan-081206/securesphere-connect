import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import http from "http";
//import session from "express-session";


// Routes
import complaintRoutes from "./routes/complientroutes.js";
import authRoutes from "./routes/authroutes.js";
import testRoutes from "./routes/testroute.js";

// Models (for passport)
//import User from "./models/usermodel.js";

const app = express();
const server = http.createServer(app);

//app.locals.models = { User };
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:8081",
    credentials: true,
  })
);

app.use(express.json());
// app.use(
//   session({
//     secret: process.env.SESSION_SECRET || "super_secret_key",
//     resave: false,
//     saveUninitialized: false,
//     cookie: {
//       httpOnly: true,
//       secure: false, 
//       maxAge: 24 * 60 * 60 * 1000,
//     },
//   })
// );
app.use("/api/complaints", complaintRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);


app.get("/", (req, res) => {
  res.send("🛡️ Cybercrime Reporting Server is running");
});

app.use((err, req, res, next) => {
  console.error("⚠️ Server error:", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    process.exit(1);
  }
}
const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  server.listen(PORT, () => {
    console.log(`🚀 Server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("❌ Fatal startup error:", err);
  process.exit(1);
});
