let mongoose = require('mongoose');

let followingsSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     userId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },
     followings:{type:String} 
  
} )

module.exports = mongoose.model('followings', followingsSchema);