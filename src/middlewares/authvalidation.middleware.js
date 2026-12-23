const{body,validationResult} = require('express-validator')

async function validateResult(req,res,next){
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({
            errors:errors.array()
        })
    }
    next()
}

const registerAdminValidationRules = [
    body('adminname')
        .isString()
        .withMessage("admin name numst be string")
        .isLength({min:3,max:20})
        .withMessage("admin name numst be length 3 to 20"),

    body('email')
        .isEmail()
        .withMessage("email must be email"),
    
    body('password')
        .isLength({min:4})
        .withMessage("greater than 3"),
    
    validateResult
]

module.exports = {registerAdminValidationRules}