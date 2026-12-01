const mongoose = require("mongoose");

const challengeCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      default: "",
    },
    color: {
      type: String,
      default: "#6D28D9",
    },
    priority: {
      type: Number,
      default: 0,
      index: true,
    },
    participantsCount: {
      type: Number,
      default: 0,
    },
    status: {
      type: Number, // 1: Active, 0: Inactive
      default: 1,
    },
    createddatetime: {
      type: String,
      default: () => new Date().toISOString(),
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model(
  "challenge_categories",
  challengeCategorySchema,
);
