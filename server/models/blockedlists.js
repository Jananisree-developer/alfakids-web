let mongoose = require('mongoose');

let blockedlistSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     blockeduserId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },
     blockedbyuserId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" }
  
} )

module.exports = mongoose.model('blockedlists', blockedlistSchema);