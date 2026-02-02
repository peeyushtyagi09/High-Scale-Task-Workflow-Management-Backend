const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { SaltValue } = require('../example.env')

const UserSchema = new mongoose.Schema({
    email: {
        type: String, 
        required: true, 
        unique: true, 
        lowercase: true, 
        trim: true, 
        index: true, 
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please provide a valid email address",
        ],
    },

    password: {
        type:String, 
        required: true,
        minlength: 12,  // according to the recomendation
        select: false, 
    },
    isVerified: {
        type:Boolean, 
        default: false, 
    },
    failedLoginAttempts: {
        type: Number, 
        default: 0, 
    },
    LockUntil: {
        type: Date
    },
}, {timestamps: true,});

// Hash password before saving

UserSchema.pre("save", async function (next) {
    if(!this.isModified("password")) return next();

    const salt = await bcrypt.genSalt(SaltValue);
    this.password = await bcrypt.hash(this.password, salt);
    next();
})

// compare password
UserSchema.methods.comparePassword = async function (candidatePassword){
    return bcrypt.compare(candidatePassword, this.password);
};

UserSchema.methods.isLocked = function () {
    return !!(this.LockUntil && this.LockUntil > Date.now());
};

module.exports = mongoose.model("User", UserSchema);
