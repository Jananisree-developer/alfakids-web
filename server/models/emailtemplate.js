let mongoose = require('mongoose');

let emailtemplateSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     name:{type:String},
     content:{type:String},
         status:{type:Number} 
  
} )

module.exports = mongoose.model('emailtemplates', emailtemplateSchema);