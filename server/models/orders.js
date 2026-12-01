let mongoose = require('mongoose');

let ordersSchema = mongoose.Schema({
        id:{type:mongoose.Schema.Types.ObjectId },
        postId:{ type: mongoose.Schema.Types.ObjectId, ref: "posts" },
            userId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },
        transactionid:{type:String},
         ordernumber:{type:String},
        paymentstatus:{type:Number}  ,
        price:{type:String},
        createddatetime:{type:String},
       
        expirydatetime:{type:String},
        posttype:{type:String}  ,
        transactiondata:{type:String},
        
        refundedid:{type:String},

        refundstatus:{type:String},
          
           
  
} )

module.exports = mongoose.model('orders', ordersSchema);