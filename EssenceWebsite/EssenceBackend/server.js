const express = require('express')
const router = require('./Routes/route')
const app = express()
const port = 3000
require('./DataBase/db')

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/', router)

app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))