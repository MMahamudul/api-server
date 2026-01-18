/* require('dotenv').config()
const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/items', require('./routes/items'))

app.listen(5000, () => console.log('API running on http://localhost:5000')) */

require('dotenv').config()
const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/items', require('../routes/items'))

module.exports = app
