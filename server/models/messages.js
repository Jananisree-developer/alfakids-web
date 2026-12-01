let mongoose = require('mongoose');

let messagesSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     senderuserId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" } ,
     receiveruserId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },
         status:{type:Number} 
  
} )

module.exports = mongoose.model('messages', messagesSchema);