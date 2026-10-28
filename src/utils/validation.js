const validator = require("validator")


const validateSignUpData = (req) => {
    const {firstName,lastName,emailId,password} = req.body;

    if(!firstName || !lastName){
        throw new Error("Name is not Valid")
    }
    else if(!validator.isEmail(emailId)){
        throw new Error("Enter a valid email")
    }
    else if(!validator.isStrongPassword(password)){
        throw new Error("Please enter a strong Password")
    }
}

const validateEditProfile = (req) => {

    const allowedEditField = [
        "firstName",
        "lastName",
        "emailId",
        "age",
        "about",
        "photoUrl",
        "skills"
    ];

    const isEditAllowed = Object.keys(req.body).every((field) =>
        allowedEditField.includes(field)
    );

    return isEditAllowed;


}

module.exports = {
    validateSignUpData,
    validateEditProfile
}