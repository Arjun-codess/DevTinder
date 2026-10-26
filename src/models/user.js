const mongoose = require("mongoose")
const validator = require("validator")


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
        required:true,
        min:18
    },
    gender:{
        type:String,
        validate(value){
            if(!["male", "female", "other"].includes(value)){
                throw new Error("gender data is not valid")
            }
        },
    },
    photoUrl:{
        type:String
    },
    about:{
        type:String,
        default:"Enter some content"
    },
    skills: {
        type: [String],
        validate(value) {
            if (value.length > 5) {
                throw new Error("Maximum 5 skills are allowed");
            }
        }
    }
},
{
    timestamps:true
}
);




const User = mongoose.model("User",userSchema)
module.exports = User;