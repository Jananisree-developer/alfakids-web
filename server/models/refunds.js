let mongoose = require('mongoose');

let refundsSchema = mongoose.Schema({
        id:{type:mongoose.Schema.Types.ObjectId },
       orderId:{ type: mongoose.Schema.Types.ObjectId, ref: "orders" },
            
        
        refundedid:{type:String},

        refundstatus:{type:String},
          
           
  
} )

module.exports = mongoose.model('refunds', refundsSchema);