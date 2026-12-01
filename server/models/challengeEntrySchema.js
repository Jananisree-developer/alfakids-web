const mongoose = require("mongoose");

const challengeEntrySchema = new mongoose.Schema({
  challengeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "challengesfrom",
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "clients",
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 60,
  },
  videoUrl: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    trim: true,
    maxlength: 300,
  },
  status: {
    type: Number,
    default: 1, // 1: Active, 0: Deleted
  },
  createddatetime: {
    type: String,
    default: () => new Date().toISOString(),
  },
});

module.exports =
  mongoose.models.challenge_entries ||
  mongoose.model("challenge_entries", challengeEntrySchema);