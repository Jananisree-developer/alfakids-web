let mongoose = require("mongoose");

let postsSchema = mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "clients" },
  topic: { type: String },
  caption: { type: String },
  status: { type: Number },
  thumbnail: { type: String },
  youtubeurllink: { type: String },
  createddatetime: { type: String },
  advertisement: { type: Number },
  paid: { type: Number },
  expirydatetime: { type: String },
  contactname: { type: String },
  contactnumber: { type: String },
  challenge: { type: Number },
  postvotes: { type: Number },
  expired: { type: Number },
});

module.exports = mongoose.model("posts", postsSchema);
