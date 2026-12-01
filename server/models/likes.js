let mongoose = require("mongoose");

let likesSchema = mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "clients" },
  postId: { type: mongoose.Schema.Types.ObjectId, ref: "posts" },

  createddatetime: { type: String },
});

likesSchema.index({ userId: 1, postId: 1 }, { unique: true });


module.exports = mongoose.model("likes", likesSchema);
