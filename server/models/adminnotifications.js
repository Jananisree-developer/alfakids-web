let mongoose = require('mongoose');

let adminnotificationsSchema = mongoose.Schema({
            id:{type:mongoose.Schema.Types.ObjectId },
             
            notifyfromuserId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" }  ,


            notifypostId:{ type: mongoose.Schema.Types.ObjectId, ref: "posts" }  ,

           

            notifytype:{type:Number},

            notifyviewed:{type:Number},
            
            createddatetime:{type:String}
  
} )

module.exports = mongoose.model('adminnotifications', adminnotificationsSchema);