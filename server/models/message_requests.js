let mongoose = require('mongoose');

let message_requestsSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
   
         sender: { type: mongoose.Schema.Types.ObjectId, ref: "clients" },
           receiver: { type: mongoose.Schema.Types.ObjectId, ref: "clients" },
           active :{type:Number}
  
} )

module.exports = mongoose.model('message_requests', message_requestsSchema);