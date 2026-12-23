const express = require('express')
const authController = require('../controllers/auth.controller.js')
const validationRule = require('../middlewares/authvalidation.middleware.js')

const router = express.Router()

router.post('/register-admin',validationRule.registerAdminValidationRules,authController.registeradmin)
router.post('/login-admin',authController.loginadmin)

module.exports = router
