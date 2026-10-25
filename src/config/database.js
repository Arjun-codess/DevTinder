const mongoose = require("mongoose")

const connectDB = async () => {
    await mongoose.connect(
    "mongodb+srv://arjunsinghyadav1001_db_user:9Nvtut9LC3XgEYJV@cluster0.39b6fct.mongodb.net/devTinder"
    
    )
}


module.exports = {connectDB}