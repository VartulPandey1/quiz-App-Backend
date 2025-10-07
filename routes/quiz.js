const express = require("express");
const Quiz = require("../models/quiz");
const User = require("../models/user");
const checkRole = require("../middleware/checkRole");
// const checkRole = require("../middleware/checkrole");

const router = express.Router();

// Create quiz — only admin
router.post("/", async (req, res) => {
  try {
    const quiz = new Quiz(req.body);
    await quiz.save();
    return res.status(201).json(quiz);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// Update quiz — only admin
router.put("/:id", checkRole(["admin"]), async (req, res) => {
  try {
    const updated = await Quiz.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ error: "Quiz not found" });
    }
    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// Delete quiz — only admin
router.delete("/:id", async (req, res) => {
  try {
    await Quiz.findByIdAndDelete(req.params.id);
    return res.json({ message: "Deleted" });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// Get all quizzes — admin & user
router.get("/", async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    return res.json(quizzes);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Submit answer / quiz — user only
router.post("/submit", checkRole(["user"]), async (req, res) => {
  try {
    const { username, quizId, answers } = req.body;
    // you expect the front end to send username, quizId, answers map
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ error: "Quiz not found" });
    }

    // compute score
    let score = 0;
    const qs = quiz.questions || [];
    qs.forEach((q) => {
      const qid = q._id.toString();
      const userAns = answers[qid];
      const correct = q.answer; // assumed an array or single
      if (Array.isArray(correct)) {
        if (correct.includes(userAns)) score += 1;
      } else {
        if (userAns && userAns.toString() === correct.toString()) {
          score += 1;
        }
      }
    });

    // persist score
    user.score = (user.score || 0) + score;
    await user.save();

    return res.json({ message: "Score updated", score: user.score });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
