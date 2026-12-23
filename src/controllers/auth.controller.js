const adminModel = require("../modules/user.module.js")
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

async function registeradmin(req,res) {
    const {adminname,email,password} = req.body
    
    const isemailexits = await adminModel.findOne({
        email
    })
    if(isemailexits){
        return res.status(409).json({
            message : "admin already exits"
        })
    }
    
    const hash = await bcrypt.hash(password,10)

    const admin = await adminModel.create({
        adminname,
        email,
        password : hash
    })

    const token = jwt.sign({
        id:admin._id
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message:"admin create",
        admin,
        token
    })
}


async function loginadmin(req,res){
    const {adminname,email,password} = req.body
    
    const admin = await adminModel.findOne({
        email
    })
    if(!admin){
        return res.status(409).json({
            message : "admin email not found"
        })
    }

    const isvalidpassword = await bcrypt.compare(password,admin.password)

    if(!isvalidpassword){
        return res.status(409).json({
            message : "invlaid password"
        })
    }
    const token = jwt.sign({
        id:admin._id
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message:"login successfully",
        admin
    })

}



module.exports = {registeradmin,loginadmin}