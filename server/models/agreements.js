let mongoose = require('mongoose');

let agreementsSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     userId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" } ,

     postcontent:{type:Number} ,
     youtubepostcontent:{type:Number} ,
     adultpostcontent:{type:Number} ,
     afterpostcontent:{type:Number} ,
     kidscontent:{type:Number} ,
     advcontent:{type:Number} ,
     invitecontent:{type:Number} 



    
    
  
} )

module.exports = mongoose.model('agreements', agreementsSchema);