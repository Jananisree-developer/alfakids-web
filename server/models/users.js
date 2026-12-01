let mongoose = require('mongoose');

let userSchema = mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    name: { type: String },
    username: { type: String },
    password: { type: String },
    email: { type: String },
    profilepicture: { type: String },
    token: { type: String },

    resetOtp: { type: String },
    resetOtpExpiresAt: { type: Date },

    role: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "roles"
    },

    status: { type: Number }
});

module.exports = mongoose.model('users', userSchema);