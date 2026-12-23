const express = require('express')
const authRoutes = require('./routes/auth.routes.js')
const cookieparse = require('cookie-parse')


const app = express()
app.use(express.json())


app.use('/api/auth/',authRoutes)

module.exports = app