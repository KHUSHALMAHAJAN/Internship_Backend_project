const jwt = require('jsonwebtoken')

async function middlewarechecktoenadmin(req,res,next){
    const token = req.cookies.token


if(!token){
    return res.status(401).json({
        message : "unauthorized no"
    })
}
try{
    const decode = jwt.verify(token,process.env.JWT_SECRET)
    next()
}
catch(err){
    return res.status(401).json({
        message : "unauthorized"
    })
}

}
module.exports = {middlewarechecktoenadmin}