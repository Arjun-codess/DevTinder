const mongoose = require("mongoose")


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
        trim:true
    },
    password:{
        type:String,
        required:true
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
    skills:{
        type:[String]
    },
},
{
    timestamps:true
}
);




const User = mongoose.model("User",userSchema)
module.exports = User;