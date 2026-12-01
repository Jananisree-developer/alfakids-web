let mongoose = require('mongoose');

let follower_followingSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     userId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },
     followers:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" }
  
} )

module.exports = mongoose.model('followers_followings', follower_followingSchema);