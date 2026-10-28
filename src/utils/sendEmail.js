const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "arjunsinghyadav1001@gmail.com",
        pass: "user_password"
    }
});

const sendEmail = async (to, subject, text) => {
    await transporter.sendMail({
        from: "arjunsinghyadav1001@gmail.com",
        to,
        subject,
        text
    });
};

module.exports = sendEmail;

