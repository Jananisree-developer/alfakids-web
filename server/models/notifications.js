let mongoose = require('mongoose');

let notificationsSchema = mongoose.Schema({
            id:{type:mongoose.Schema.Types.ObjectId },
            notifytouserId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" }  ,
            notifyfromuserId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" }  ,


            notifypostId:{ type: mongoose.Schema.Types.ObjectId, ref: "posts" }  ,

            notifymessage:{type:String},

            notifytype:{type:Number},

            notifyviewed:{type:Number},

             notifycomments:{type:String},
            
            createddatetime:{type:String}
  
} )

module.exports = mongoose.model('notifications', notificationsSchema);