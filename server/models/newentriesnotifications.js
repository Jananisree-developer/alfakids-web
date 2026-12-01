let mongoose = require('mongoose');

let newentriesnotificationsSchema = mongoose.Schema({
            id:{type:mongoose.Schema.Types.ObjectId },
          

            schools:{type:Number} ,
            subjects:{type:Number} ,
            teachers:{type:Number} ,
            students:{type:Number} ,
            posts:{type:Number} ,
            ads:{type:Number} ,
            orders:{type:Number} ,
            streams:{type:Number} ,
            challenges:{type:Number} ,
            enquiries:{type:Number} 

 
         
  
} )

module.exports = mongoose.model('newentriesnotifications', newentriesnotificationsSchema);