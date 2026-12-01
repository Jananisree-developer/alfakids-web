let mongoose = require('mongoose');

let subjectSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     name:{type:String} ,
         status:{type:Number} ,
         clientid: { type: mongoose.Schema.Types.ObjectId, ref: "clients" }
  
} )

module.exports = mongoose.model('subjects', subjectSchema);