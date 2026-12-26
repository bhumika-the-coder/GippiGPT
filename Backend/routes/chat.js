import express from "express";
import Thread from "../models/Thread.js";
import getOpenAiAPIResponse from "../utils/openai.js";
import isAuthenticated from "../middleware/authMiddleware.js";

const router = express.Router();

//test
router.post("/test", async (req, res) => {
  try {
    const thread = new Thread({
      threadId: "xyz",
      title: " Testing New Thread ",
    });
    const response = await thread.save();
    res.send(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to save in DB" });
  }
});

//Get all threads
router.get("/thread", isAuthenticated,async (req, res) => {
  try {
    const threads = await Thread.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    //descending order of updatedAt
    res.json(threads);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to fetch thread!" });
  }
});

router.get("/thread/:threadId",isAuthenticated, async (req, res) => {
  const { threadId } = req.params;
  try {
    const thread = await Thread.findOne({
  threadId,
  userId: req.user._id,
});
    if (!thread) {
      return res.status(404).json({ error: "Thread is not found!" });
    }
    res.json(thread.messages);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to fetch chat!" });
  }
});

//delete
router.delete("/thread/:threadId",isAuthenticated, async (req, res) => {
  const { threadId } = req.params;
  try {
    const deletedThread = await Thread.findOneAndDelete({
  threadId,
  userId: req.user._id,
});
    if (!deletedThread) {
      return res.status(404).json({ error: "Thread could not found!" });
    }
    return res.status(200).json({ success: "Thread Deleted Successfully!!" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "Failed to delete thread!" });
  }
});

//chat storing route
router.post("/chat",isAuthenticated, async (req, res) => {
  console.log("BODY:", req.body);
  const { threadId, message } = req.body;
  if (!threadId || !message) {
    return res.status(400).json({ error: "missing required fields!" });
  }
  try {
    let thread = await Thread.findOne({
  threadId,
  userId: req.user._id,
});
    if (!thread) {
      //create a new thread in db
      thread = new Thread({
        userId:req.user._id,
        threadId,
        title: message,
        messages: [{ role: "user", content: message }],
      });
    } else {
      thread.messages.push({
        role: "user",
        content: message,
      });
    }

    const assistantReply = await getOpenAiAPIResponse(message);
    console.log(assistantReply);
    thread.messages.push({
      role: "assistant",
      content: assistantReply,
    });
    thread.updatedAt = new Date();
    await thread.save();
    res.json({ reply: assistantReply });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "something went wrong!!" });
  }
});
export default router;
