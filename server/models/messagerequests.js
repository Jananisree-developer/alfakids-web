let mongoose = require('mongoose');

let messagerequestsSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
   
         senderuserId: { type: mongoose.Schema.Types.ObjectId, ref: "clients" },
           receiveruserId: { type: mongoose.Schema.Types.ObjectId, ref: "clients" },
           accepted :{type:Number}
  
} )

module.exports = mongoose.model('messagerequests', messagerequestsSchema);