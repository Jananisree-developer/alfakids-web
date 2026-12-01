const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["private", "public", "prize"],
    default: "private",
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 60,
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 300,
  },
  prizeAmount: {
    type: Number,
    default: 0,
  },
  currency: {
    type: String,
    default: "INR",
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "clients",
  },
  status: {
    type: Number,
    default: 1, // 1: Active, 0: Closed
  },
  participantsCount: {
    type: Number,
    default: 0,
  },

  createddatetime: {
    type: String,
  },
});

module.exports = mongoose.model("challengesfrom", challengeSchema);
