let mongoose = require('mongoose');

let conversationsSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     messageId:{ type: mongoose.Schema.Types.ObjectId, ref: "messages" },
       senderuserId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },
       receiveruserId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },

     message:{type:String} ,
         status:{type:Number} ,
          messageread:{type:Number} ,
          createddatetime:{type:String}
  
} )

module.exports = mongoose.model('conversations', conversationsSchema);