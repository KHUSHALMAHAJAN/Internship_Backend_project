const express = require('express')
const authRoutes = require('./routes/auth.routes.js')
const cookieparser = require('cookie-parser')
const studentRoutes = require("./routes/student.routes.js")


const app = express()
app.use(cookieparser())
app.use(express.json())


app.use('/api/auth/',authRoutes)
app.use('/api/student/',studentRoutes)

app.get('/test', (req, res) => {
    res.send('Server is working');
});

module.exports = app