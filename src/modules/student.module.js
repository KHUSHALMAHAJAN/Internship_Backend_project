const mongoose = require('mongoose')
const studentSchema = new mongoose.Schema({
    rollNo:{
        type:Number,
        required:true,
        unique:true
    },
    image:{
        type:String
    },
    name:{
        type:String,
        required:true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },

    department: {
        type: String,
        required: true
    },

    year: {
        type: String,
        required: true
    }
})

const studentModel = mongoose.model("student",studentSchema)
module.exports = studentModel   