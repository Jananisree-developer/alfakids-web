let mongoose = require("mongoose");

let roleSchema = mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId },
  name: { type: String },
  permissions: { type: String },
  status: { type: Number },
});

module.exports = mongoose.model("roles", roleSchema);
