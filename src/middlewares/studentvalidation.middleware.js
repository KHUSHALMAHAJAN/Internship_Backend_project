const{body,validationResult} = require('express-validator')

async function validateResult(req,res,next){
    const errors = validationResult(req)
    console.log("Request Body:", req.body)
    if(!errors.isEmpty()){
        return res.status(400).json({
            errors:errors.array()
        })
    }
    next()
}

const registerStudentValidationRules = [
    
    body('name')
        .isString()
        .withMessage(" name numst be string")
        .isLength({min:3,max:20})
        .withMessage("name numst be length 3 to 20"),

    body('email')
        .isEmail()
        .withMessage("email must be email"),
    
    
    validateResult
]

module.exports = {registerStudentValidationRules}