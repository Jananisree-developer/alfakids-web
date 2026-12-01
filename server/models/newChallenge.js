const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "userCollection",
    required: true,
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  videoUrl: { type: String, default: "" },
  rules: { type: String, default: "" },
  category: { type: String, default: "General" },
  difficulty: { type: String, default: "Medium" },
  duration: { type: String, default: "7 Days" },
  participantLimit: { type: Number, default: 50 },
  prizeType: { type: String, default: "None" },
  prizeAmount: { type: Number, default: 0 },
  currency: { type: String, default: "INR" },
  friends: [{ type: mongoose.Schema.Types.ObjectId, ref: "userCollection" }],

  viewsCount: { type: Number, default: 0 },
  likesCount: { type: Number, default: 0 },
  commentsCount: { type: Number, default: 0 },
  savesCount: { type: Number, default: 0 },
  createddatetime: { type: Date, default: Date.now },
});

// Single clean export
module.exports = mongoose.model("challengeCollection", challengeSchema);
