const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/user");
const validator = require("validator");
const sendEmail = require("../utils/sendEmail");

const passwordRouter = express.Router();

passwordRouter.post("/password/forgot", async (req, res) => {
    try {
        const { emailId } = req.body;

        if (!emailId) {
            return res.status(400).send("Email is required");
        }

        const user = await User.findOne({ emailId });

        const message =
            "If the account exists, a reset token will be sent.";

        if (!user) {
            return res.status(200).send("User not found");
        }

        const resetToken = Math.random()
            .toString(36)
            .substring(2, 15);

        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires =
            Date.now() + 15 * 60 * 1000;

        await user.save();

        try {
            await sendEmail(
                user.emailId,
                "Password Reset Token",
                `Your reset token is: ${resetToken}\n` +
                "This token expires in 15 minutes."
            );
        } catch (emailError) {
            user.resetPasswordToken = undefined;
            user.resetPasswordExpires = undefined;

            await user.save();

            throw emailError;
        }

        return res.status(200).send(message);

    } catch (err) {
        console.error(err);
        return res.status(500).send("Something went wrong");
    }
});


passwordRouter.post("/password/reset/:token", async (req, res) => {
    try {
        const { token } = req.params;
        const { newPassword } = req.body;

        if (!validator.isStrongPassword(newPassword)) {
            return res.status(400).send(
                "Please set a strong Password"
            );
        }

        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).send(
                "Invalid or expired reset token"
            );
        }

        user.password = await bcrypt.hash(newPassword, 10);

        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        return res.status(200).send(
            "Password reset successfully"
        );

    } catch (err) {
        console.error(err);
        return res.status(500).send("Something went wrong");
    }
});

module.exports = passwordRouter;