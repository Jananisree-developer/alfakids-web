let mongoose = require("mongoose");

let challengesSchema = mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId },

  title: { type: String },
  url: { type: String },
  startdatetime: { type: String },
  enddatetime: { type: String },
  createddatetime: { type: String },
  status: { type: Number },
  prize: { type: String },
  current: { type: Number, default: 0 },
  winnerpostId: { type: mongoose.Schema.Types.ObjectId, ref: "posts" },
  winneruserId: { type: mongoose.Schema.Types.ObjectId, ref: "clients" },

  // new fields
  image: { type: String, default: "" },
  categoryid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "challengecategories",
  },
  agegroup: { type: String, default: "" },
  limit: { type: Number, default: 0 }, // 0 = no limit
  description: { type: String, default: "" },
});

module.exports = mongoose.model("challenges", challengesSchema);
