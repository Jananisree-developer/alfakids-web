let mongoose = require("mongoose");

let challengesubmissionsSchema = mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId },

  challengeId: { type: mongoose.Schema.Types.ObjectId, ref: "challenges" },

  postId: { type: mongoose.Schema.Types.ObjectId, ref: "posts" },

  winner: { type: Number },
});

module.exports = mongoose.model(
  "challengesubmissions",
  challengesubmissionsSchema,
);
