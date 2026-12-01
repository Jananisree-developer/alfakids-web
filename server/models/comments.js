// let mongoose = require('mongoose');

// let commentsSchema = mongoose.Schema({
//     id:{type:mongoose.Schema.Types.ObjectId },
//      userId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },
//      postId:{ type: mongoose.Schema.Types.ObjectId, ref: "posts" },

//          comments:{type:String},
//  status:{type:Number} ,
//            createddatetime:{type:String}
  
// } )

// module.exports = mongoose.model('comments', commentsSchema);

const mongoose = require("mongoose");

const commentsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "clients", required: true },
  postId: { type: mongoose.Schema.Types.ObjectId, ref: "posts", required: true },
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: "comments", default: null }, // 👈 New: parent comment ID
  comments: { type: String, required: true },
  status: { type: Number, default: 1 },
  createddatetime: { type: String },
});

module.exports = mongoose.models.comments || mongoose.model("comments", commentsSchema);