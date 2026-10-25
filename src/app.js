const express = require("express")
require("./config/database")
const {connectDB} = require("./config/database")


const app = express()




connectDB()
    .then(() => {
        console.log("database connected successfully");
        app.listen(3000, () => {
        console.log("server is running on pport 3000");  
    });
    
}).catch(err => {
    console.log("database cannot connect");
});




