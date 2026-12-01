let mongoose = require('mongoose');

let challengespostvotesSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },

    challengeId:{ type: mongoose.Schema.Types.ObjectId, ref: "challenges" },
    
     postId:{ type: mongoose.Schema.Types.ObjectId, ref: "posts" },

      voteruserId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },

  phonenumber:{type:String},


           createddatetime:{type:String}
  
} )

module.exports = mongoose.model('challengespostvotes', challengespostvotesSchema);