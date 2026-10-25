const express = require("express")
const {connectDB} = require("./config/database")
const User = require("./models/user")


const app = express()


app.post("/signup", async (req,res) => {
    const user = new User({
        firstName:"Arjun",
        lastName:"Singh",
        emailId:"asy@gmail.com",
        password:"arjun@123"
    });

    try {
        await user.save()
        res.send("user addedd successfullyyy")
    } catch (error) {
        res.status(400).send("Error occured" + error.message)
    }
})





















connectDB()
    .then(() => {
        console.log("database connected successfully");
        app.listen(3000, () => {
        console.log("server is running on pport 3000");  
    });
    
}).catch(err => {
    console.log("database cannot connect");
});




