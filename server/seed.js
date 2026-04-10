const fs = require('fs')
const path = require('path')
const bcrypt = require('bcryptjs')
require('dotenv').config()

const pool = require('./db')

async function seed() {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8')
  await pool.query(schema)

  // test user
  const hash = await bcrypt.hash('admin123', 10)
  await pool.query(
    `INSERT INTO users (email, password_hash, name, company)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO NOTHING`,
    ['admin@test.com', hash, 'John Andre', 'Storfjord AS']
  )

  console.log('seed complete')
  await pool.end()
}

seed().catch(err => {
  console.error(err)
  process.exit(1)
})
