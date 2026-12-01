let mongoose = require('mongoose');

let livestreamsSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
    userId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },
     topic:{type:String},
     caption:{type:String},
     meetinglink:{type:String},

          status:{type:Number} ,
         startdate:{type:String},
         starttime:{type:String},
      createddatetime:{type:String},
     startdatetime:{type:String}
} )

module.exports = mongoose.model('livestreams', livestreamsSchema);