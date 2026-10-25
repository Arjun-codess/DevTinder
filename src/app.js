const express = require("express")
const {connectDB} = require("./config/database")
const User = require("./models/user")


const app = express()
app.use(express.json())

app.post("/signup", async (req,res) => {
    // console.log(req.body);
    
    
    const user = new User(req.body);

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




