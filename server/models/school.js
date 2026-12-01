let mongoose = require('mongoose');

let schoolSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
        name:{type:String} ,
        status:{type:Number} ,
        address1 :{type:String} ,
        address2 :{type:String} ,
        city :{type:String} , 
        country :{type:String} ,
        state :{type:String} ,
        email :{type:String} ,
        phone :{type:String} ,
        website :{type:String} ,
        pincode : {type:String} ,
         clientid: { type: mongoose.Schema.Types.ObjectId, ref: "clients" }
  
} )

module.exports = mongoose.model('schools', schoolSchema);