const express = require('express')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/auth')
const translationsRoutes = require('./routes/translations')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/translations', translationsRoutes)

app.listen(PORT, () => {
  console.log('server running on port ' + PORT)
})
