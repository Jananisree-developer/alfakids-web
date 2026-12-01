let mongoose = require('mongoose');

let followersSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     userId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },
     followers:{type:String} 
  
} )

module.exports = mongoose.model('followers', followersSchema);