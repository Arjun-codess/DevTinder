const express = require("express")
const {userAuth} = require("../middlewares/auth")


const requestRouter = express.Router()


requestRouter.post("/sendconnectionrequest", userAuth, async(req,res) => {

    try {
        const user = req.user;
        
        res.send(user.firstName +"Sent the connection request")
    } catch (err) {
        res.status(400).send("Do not send conection request")
        
    }
})


module.exports = requestRouter;