const express = require("express")
const bcrypt = require("bcrypt")
const User = require("../models/user")
const {userAuth} = require("../middlewares/auth")
const {validateSignUpData} = require("../utils/validation")


const authRouter = express.Router();



authRouter.post("/signup", async (req,res) => {
    try{
        validateSignUpData(req)

        const {firstName,lastName,emailId,password} = req.body;

        const hashPass = await bcrypt.hash(password,10)
    
        const user = new User({
            firstName,
            lastName,
            emailId,
            password:hashPass,
            
        });
            const saveUser=await user.save()
            const token  = await saveUser.getJWT();
            
            res.cookie("token", token,{
                expires:new Date(Date.now() + 10 * 3600000)
            })
            res.json({message:"user addedd successfullyyy",data:saveUser})
        } catch (error) {
            res.status(400).send("Error occured" + error.message)
    }
})

authRouter.post("/login", async(req,res) => {
    try{
        const {emailId,password} = req.body;
        const user = await User.findOne({emailId})

        if(!user){
            throw new Error("Emailid is not present")
        }
        
        const isPasswordValid = await user.validatePassword(password)
        
        if(!isPasswordValid){
            throw new Error(" Invalid password")
        }
        else{
            const token  = await user.getJWT();
            
            res.cookie("token", token,{
                expires:new Date(Date.now() + 10 * 3600000)
            })
            res.send(user);
        }
    }
    catch(err){
        res.status(400).send("Error" +err.message)
    }

})

authRouter.post("/logout", userAuth, async (req, res) => {
    try {
        res.cookie("token", null, {
            expires: new Date(0)
        });

        res.send("Logout Successfully");
    } catch (err) {
        res.status(400).send("Error: " + err.message);
    }
});

module.exports = authRouter;