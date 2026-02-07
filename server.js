require("dotenv").config();

const express = require("express");
const cors = require("cors");

const Feedbackdb = require("./DB/Feedbackdb");
const Feedback = require("./models/FeedbackSchema");

const app = express();

app.use(cors());
app.use(express.json());


// ⭐ Connect DB
Feedbackdb();


// POST
app.post("/feedback", async (req, res) => {
  try {
    const newFeedback = new Feedback(req.body);
    await newFeedback.save();

    res.json({ message: "Saved" });
  } catch (err) {
    res.status(500).json(err);
  }
});


// GET
app.get("/feedback", async (req, res) => {
  const data = await Feedback.find();
  res.json(data);
});


app.listen(5000, () => {
  console.log("🚀 Server running on 5000");
});
