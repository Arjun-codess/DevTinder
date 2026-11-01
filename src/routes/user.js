const express = require("express");
const { userAuth } = require("../middlewares/auth");
const { ConnectionRequestModel } = require("../models/connectionRequest");


const userRouter = express.Router();

const USER_SAFE_DATA = ["firstName", "lastName","photoUrl","age","about","skills"]

userRouter.get("/user/requests", userAuth, async(req,res) => {
    try {
        const loggedInUser = req.user;

        const connectionRequest = await ConnectionRequestModel.find({
            toUserId:loggedInUser._id,
            status:"interested"
        }).populate("fromUserId", USER_SAFE_DATA)

        if (connectionRequest.length === 0) {
            return res.status(200).json({
                message: "No pending connection requests",
                data: []
            });
        }

        res.json({
            message:"data fetched successfully",
            data:connectionRequest
        })

    } catch (err) {
        res.status(400).send("ERROR" +err.message)
    }
});


userRouter.get("/user/connections", userAuth, async(req,res) => {
    try {
        
        const loggedInUser = req.user;

        const connectionRequest = await ConnectionRequestModel.find({
            $or:[
                {toUserId: loggedInUser._id, status: "accepted"},
                {fromUserId: loggedInUser._id, status: "accepted"},
            ]
        })
        .populate("fromUserId", USER_SAFE_DATA)
        .populate("toUserId", USER_SAFE_DATA);

        const data = connectionRequest
                .filter(row => row.fromUserId && row.toUserId)
                .map(row => {
                if (row.fromUserId._id.toString() === loggedInUser._id.toString()) {
            return row.toUserId;
        }
        return row.fromUserId;
    })

        res.json({
            data
        })

    } catch (err) {
        res.status(400).send({
            message: err.message
        })
    }
});


module.exports = userRouter;