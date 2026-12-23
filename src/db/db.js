const mongoose = require('mongoose')

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("connect DB")
    }
    catch(err){
        console.log("error ",err);
        
    };
    
}

module.exports = connectDB