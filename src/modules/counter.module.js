const mongoose  = require('mongoose')

const counterSchema = new mongoose.Schema({
    _id:{
        type:String,
        required : true
    },
    sequence_value:{
        type:Number,
        default:0
    }
})

const counterModule = mongoose.model("conuter",counterSchema)

module.exports = counterModule