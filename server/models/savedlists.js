let mongoose = require('mongoose');

let savedlistsSchema = mongoose.Schema({
    id:{type:mongoose.Schema.Types.ObjectId },
     userId:{ type: mongoose.Schema.Types.ObjectId, ref: "clients" },
     postId:{ type: mongoose.Schema.Types.ObjectId, ref: "posts" },
    createddatetime:{type:String}
} )

module.exports = mongoose.model('savedlists', savedlistsSchema);