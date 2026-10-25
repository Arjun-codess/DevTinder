const express = require("express")
const {connectDB} = require("./config/database")
const User = require("./models/user")


const app = express()
app.use(express.json())

app.post("/signup", async (req,res) => {
    const user = new User(req.body);

    try {
        await user.save()
        res.send("user addedd successfullyyy")
    } catch (error) {
        res.status(400).send("Error occured" + error.message)
    }
})

app.get("/user", async(req,res) => {
    const userEmail = req.body.emailId;

    try{
        const user = await User.find({emailId:userEmail})
        res.send(user)
    }catch(err){
        res.status(400).send("sommething went wrong")
    }
    
})

app.get("/feed", async(req,res) => {
    try{
        const user = await User.find({});
        res.send(user)
    }
    catch(err) {
        res.status(400).send("An error occured")
    }
})

app.delete("/user", async(req,res) => {
    const userId = req.body.userId

    try{
        const user = await User.findByIdAndDelete(userId)
        res.send("deleted successfully");
    }
    catch(err) {
        res.status(400).send("Ann error occur" + err.message)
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




