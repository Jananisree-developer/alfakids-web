let mongoose = require('mongoose');

let messagesSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
       name:{type:String} ,

         email:{type:String} ,

         message:{type:String} ,
         createddatetime :{type:String} 
  
} )

module.exports = mongoose.model('enquiries', messagesSchema);