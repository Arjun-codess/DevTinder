const adminAuth = (req,res,next) => {
    console.log("Admin auth is gettihng checked");
    const token  = "xyz";

    const isAdminAuthorised = token  === "xyz"

    if(!isAdminAuthorised){
        res.status(401).send("Unauthorised saccess")
    }
    else{
        next();
    }
    
}

module.exports = {
    adminAuth
}