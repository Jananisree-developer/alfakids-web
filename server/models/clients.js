let mongoose = require('mongoose');

let userSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     name:{type:String},
    username:{type:String},
   lastname: { type: String },
   dob: { type: String }, 
    password:{type:String},
    email:{type:String} ,
    resetOtp: { type: String },
    resetOtpExpiresAt: { type: Date },
    resetToken: { type: String },
    mobile:{type:String} ,
    profilepicture:{type:String} ,
    token:{type:String} ,
    status:{type:Number} ,
    usertype:{type:Number} ,
    school: { type: mongoose.Schema.Types.ObjectId, ref: "schools" },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: "subjects" },
       standard:{type:String} ,
    university:{type:String} ,
    pincode:{type:String} ,
    
    created_date:{type:String},
    verified:{type:Number} ,
 
 
 
        notifylikes:{type:Number}   ,
        notifycomments:{type:Number},    
        notifyfollows:{type:Number},    


         latitude:{type:String}   ,
        longitude:{type:String},

        referralcode:{type:String},
        referredby : {type:String}   ,

   createddatetime:{type:String}


} )

module.exports = mongoose.model('clients', userSchema);