let mongoose = require('mongoose');

let blogSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     title:{type:String},
     shortdescription:{type:String},
     description : {type:String},
       url:{type:String},
        image:{type:String},

        meta_keywords:{type:String},
           meta_description:{type:String},

         createdby:{type:String},
        createddatetime:{type:String},


         status:{type:Number} 
  
} )

module.exports = mongoose.model('blog', blogSchema);