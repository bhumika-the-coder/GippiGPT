import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import session from "express-session";
import passport from "./config/passport.js";
import chatRoutes from "./routes/chat.js";
import authRouter from "./routes/auth.js";
import isAuthenticated from "./middleware/authMiddleware.js";

import { GoogleGenAI } from "@google/genai";

const app = express();
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.use(cors({
  origin: [
    "https://gippi-gpt.vercel.app",
    "https://gippigpt-1.onrender.com"
  ],
  credentials: true
}));
app.use(express.json());

app.set("trust proxy", 1);

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000,
    },
  }),
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/", authRouter);

app.use("/api", chatRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/protected", isAuthenticated, (req, res) => {
  res.json({
    message: "You are authenticated",
    user: req.user,
  });
});

//testing
app.get("/test-gemini", async (req, res) => {
  try {
    const result = await ai.models.generateContent({
      model:  "gemini-3.5-flash-lite",
      contents: "Say hello",
    });

    res.json({
      success: true,
      response: result.text,
    });

  } catch (error) {
    console.error("Gemini Error:", error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// app.post("/api/chat", async (req, res) => {

// });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
});

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected with DB");
  } catch (err) {
    console.log("Failed to connect", err);
  }
};
