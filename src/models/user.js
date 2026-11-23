const mongoose = require("mongoose")
const validator = require("validator")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")

const userSchema = mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:4,
        maxLength:20
    },
    lastName:{
        type:String
    },
    emailId:{
        type:String,
        required:true,
        lowercase:true,
        unique:true,
        trim:true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Invalid Email address" +value)
            }
        }
    },
    password:{
        type:String,
        required:true,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error("Create strong password" +value)
            }
        }
    },
    age:{
        type:Number,
        min:18
    },
    gender:{
        type:String,
        validate(value){
            if(!["male", "female", "other","Male","Female","Other"].includes(value)){
                throw new Error("gender data is not valid")
            }
        },
    },
    photoUrl:{
        type:String,
        default:"https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-symbol-image-default-avatar-profile-icon-vector-social-media-user-symbol-209498286.jpg"
    },
    about: {
        type: String,
        validate(value) {
        if (value.trim().split(/\s+/).length > 50) {
            throw new Error("About should not contain more than 50 words");
            }
        }
    },
    skills: {
        type: [String],
        validate(value) {
            if (value.length > 5) {
                throw new Error("Maximum 5 skills are allowed");
            }
        }
    },
    resetPasswordToken: {
        type: String,
        default: undefined
    },
    resetPasswordExpires: {
        type: Date,
        default: undefined
    }
},
{
    timestamps:true
}
);


userSchema.index({firstName:1,lastName:1})

userSchema.methods.getJWT = async function () {
    const user  = this;
    const token  = await jwt.sign({_id: user._id}, "devTinder$261026",{
                expiresIn:"30d"
            })
    return token;
}

userSchema.methods.validatePassword = async function (passwordInputByUser) {
    const user = this;
    const passHash = user.password;

    const isPasswordValid = await bcrypt.compare(
        passwordInputByUser,
        passHash
    );

    return isPasswordValid;
    
}



const User = mongoose.model("User",userSchema)
module.exports = User;