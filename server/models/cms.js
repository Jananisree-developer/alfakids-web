let mongoose = require('mongoose');

let cmsSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     name:{type:String},
     content:{type:String},
       url:{type:String},
         status:{type:Number} 
  
} )

module.exports = mongoose.model('cms', cmsSchema);