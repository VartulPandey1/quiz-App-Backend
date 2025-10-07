const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  role: { type: String, enum: ["admin", "user"], required: true },
  score: { type: Number, default: 0 }
});

module.exports = mongoose.model("User", userSchema);
