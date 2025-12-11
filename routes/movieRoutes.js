require('dotenv').config()
const express = require('express')
const app = express()

const movieRoutes = require('./routes/movieRoutes')

app.use('/api', movieRoutes)

const port = 3001
app.listen(port, () => {
console.log('server running on ' + port)
})