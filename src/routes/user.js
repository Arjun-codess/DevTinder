const express = require("express");
const { userAuth } = require("../middlewares/auth");
const User = require("../models/user")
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



userRouter.get("/user/feed", userAuth, async (req, res) => {
    try {
        const loggedInUser = req.user;

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 20
        ) {
            return res.status(400).json({
                message: "Invalid page or limit"
            });
        }

        const skip = (page - 1) * limit;

        if (skip > 10000) {
            return res.status(400).json({
                message: "Page limit exceeded"
            });
        }

        const connectionRequests = await ConnectionRequestModel.find({
            $or: [
                { fromUserId: loggedInUser._id },
                { toUserId: loggedInUser._id }
            ]
        }).select("fromUserId toUserId");

        const hideUsersFromFeed = [loggedInUser._id];

        connectionRequests.forEach((request) => {
            hideUsersFromFeed.push(request.fromUserId);
            hideUsersFromFeed.push(request.toUserId);
        });

        const users = await User.find({
            _id: {
                $nin: hideUsersFromFeed
            }
        })
        .select("firstName lastName age gender photoUrl about skills")
        .sort({ _id: 1 })
        .skip(skip)
        .limit(limit);

        const totalUsers = await User.countDocuments({
            _id: {
                $nin: hideUsersFromFeed
            }
        });

        return res.status(200).json({
            message: "Feed fetched successfully",
            data: users,
            pagination: {
                currentPage: page,
                limit,
                totalUsers,
                totalPages: Math.ceil(totalUsers / limit),
                hasNextPage: page * limit < totalUsers,
                hasPreviousPage: page > 1
            }
        });

    } catch (err) {
        console.error("Feed API Error:", err);

        return res.status(500).json({
            message: "Something went wrong while fetching feed"
        });
    }
});


module.exports = userRouter;