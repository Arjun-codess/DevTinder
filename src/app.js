const express = require("express")
const {connectDB} = require("./config/database")
const User = require("./models/user")
const {validateSignUpData} = require("./utils/validation")
const bcrypt = require("bcrypt")
const cookieParser = require("cookie-parser")
const jwt = require("jsonwebtoken")
const {userAuth} = require("./middlewares/auth")


const app = express()
app.use(express.json())
app.use(cookieParser())

app.post("/signup", async (req,res) => {
    try{
        validateSignUpData(req)

        const {firstName,lastName,emailId,password} = req.body;

        const hashPass = await bcrypt.hash(password,10)
        // console.log(hashPass);
    
        const user = new User({
            firstName,
            lastName,
            emailId,
            password:hashPass
        });
            await user.save()
            res.send("user addedd successfullyyy")
        } catch (error) {
            res.status(400).send("Error occured" + error.message)
    }
})

app.post("/login", async(req,res) => {
    try{
        const {emailId,password} = req.body;
        const user = await User.findOne({emailId})

        if(!user){
            throw new Error("Emailid is not present")
        }
        
        const isPasswordValid = await user.validatePassword(password)
        
        if(!isPasswordValid){
            throw new Error("Invalid password")
        }
        else{
            const token  = await user.getJWT();
            
            res.cookie("token", token,{
                expires:new Date(Date.now() + 10 * 3600000)
            })
            res.send("login Successfully")
        }
    }
    catch(err){
        res.status(400).send("Error" +err.message)
    }

})

app.get("/profile", userAuth, async(req,res) => {
    try {
        
        const user = req.user;

        res.send(user)
    } catch (err) {
        res.status(400).send("ERROR" + err.message)
    }
    
})

app.post("/sendconnectionrequest", userAuth, async(req,res) => {

    try {
        const user = req.user;
        
        res.send(user.firstName +"Sent the connection request")
    } catch (err) {
        res.status(400).send("Do not send conection request")
        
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




