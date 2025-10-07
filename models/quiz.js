const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
  questionText: String,
  type: [String],
  options: [String],
  answer: [String]
});

const QuizSchema = new mongoose.Schema({
  name: String,
  questions: [QuestionSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Quiz", QuizSchema);
