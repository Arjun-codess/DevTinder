const express = require("express")
const {userAuth} = require("../middlewares/auth")
const User = require("../models/user")
const {ConnectionRequestModel} = require("../models/connectionRequest")


const requestRouter = express.Router()

// status : ignored or interested
requestRouter.post("/request/send/:status/:toUserId", userAuth, async(req,res) => {

    try {
        const fromUserId = req.user._id;
        const toUserId = req.params.toUserId;
        const status = req.params.status;


        const allowedStatus = ["interested","ignored"];

        if(!allowedStatus.includes(status)){
            return res.status(400).json({
                message:"Invalid status type:" +status
            })
        }

        if(fromUserId.equals(toUserId)){
            return res.status(400).json({
                message:"Cannot send connection request to yourself"
            })
        }

        const existingConnectionRequest = await ConnectionRequestModel.findOne({
            $or:[
                {fromUserId,toUserId},
                {fromUserId: toUserId, toUserId:fromUserId}
            ],
        });

        if(existingConnectionRequest){
            return res
            .status(400)
            .send({message:"Connection request already exist"})
        }

        const toUser = await User.findById(toUserId);
        if(!toUser){
            return res.status(404).json({message:"User not found"})
        }
        


        const connectionRequest = new ConnectionRequestModel({
            fromUserId,
            toUserId,
            status
        });

        const data = await connectionRequest.save();

        res.json({
            message:"Connection Request sent successfully",
            data
        })

    } catch (err) {
        res.status(400).send("Do not send conection request")
    }
})


// status: acceptrd or rejected
requestRouter.post("/request/review/:status/:requestId",userAuth, async(req,res) => {
    try {
        const loggedInUser = req.user;
        const {status,requestId} = req.params;

        const allowedStatuses = ["accepted", "rejected"];
        if(!allowedStatuses.includes(status)){
            return res.status(400).json({message:"Invalid status"})
        }
        const connectionRequest = await ConnectionRequestModel.findOne({
            _id:requestId,
            toUserId:loggedInUser,
            status:"interested",
        });
        if(!connectionRequest){
            return res
            .status(404)
            .json({mesage:"Connection requested not found"})
        }

        connectionRequest.status = status;

        const data  = await connectionRequest.save();
        res.json({
            message:"Connection request" + status,data
        })



    } catch (err) {
        res.status(400).send("ERROR" +err.message);
    }
})

module.exports = requestRouter;