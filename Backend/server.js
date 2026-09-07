import express from "express";
import "dotenv/config";
import cors from"cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";

import { GoogleGenAI } from "@google/genai";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api",chatRoutes);


app.get("/", (req, res) => {
  res.send("Backend is running");
});

// app.post("/api/chat", async (req, res) => {
  
// });

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
});

const connectDB = async()=>{
  try{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected with DB");
  }catch(err){
    console.log("Failed to connect",err);
  }
}