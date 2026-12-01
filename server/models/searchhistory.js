let mongoose = require('mongoose');

let searchhistorySchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     userId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },
     searchuserId:{ type: mongoose.Schema.Types.ObjectId, ref: "posts" },
     searchpostId:{ type: mongoose.Schema.Types.ObjectId, ref: "posts" },

     
           createddatetime:{type:String}
  
} )

module.exports = mongoose.model('searchhistory', searchhistorySchema);