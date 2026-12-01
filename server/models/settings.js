let mongoose = require('mongoose');

let settingsSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
 
    companyname:{type:String},
    address:{type:String},
    city:{type:String},
    country:{type:String},
    state:{type:String},
    email:{type:String} ,
    website:{type:String} ,
    phone:{type:String} ,
     mobile:{type:String} ,

    smtphost:{type:String} ,
    smtpusername:{type:String} ,
    smtppassword:{type:String} ,
    smtpport:{type:String} ,

    facebook:{type:String} ,
    instagram:{type:String} ,
    pinterest:{type:String} ,
    linkedin:{type:String} ,
    youtube:{type:String} ,


      meta_title:{type:String} ,
    meta_keywords:{type:String} ,
    meta_description:{type:String} ,

      footer_content:{type:String}   , 


      paymentmode:{type:String} ,
      paymentsandboxapiurl:{type:String} ,
      paymentliveapiurl:{type:String} ,
      paymentsandboxusername:{type:String} ,
      paymentsandboxpassword:{type:String} ,
      paymentliveusername:{type:String} ,
      paymentlivepassword:{type:String} ,

  altpaymentsandboxusername:{type:String} ,
      altpaymentsandboxpassword:{type:String} ,
      altpaymentliveusername:{type:String} ,
      altpaymentlivepassword:{type:String} ,
      


      phonepemode:{type:String} ,
      phonepesandboxapiurl:{type:String} ,
      phonepeliveapiurl:{type:String} ,
      phonepesandboxmerchantid:{type:String} ,
      phonepesandboxkey:{type:String} ,
      phonepelivemerchantid:{type:String} ,
      phonepelivekey:{type:String} ,


      adfees:{type:String} ,
      adduration:{type:Number} ,
      challengefees:{type:String} 

 
 
} )

module.exports = mongoose.model('settings', settingsSchema);