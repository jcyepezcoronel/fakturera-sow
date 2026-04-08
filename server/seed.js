const fs = require('fs')
const path = require('path')
const bcrypt = require('bcryptjs')
require('dotenv').config()

const pool = require('./db')

async function seed() {
  // run schema
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8')
  await pool.query(schema)

  // create test user
  const hash = await bcrypt.hash('admin123', 10)
  await pool.query(
    `INSERT INTO users (email, password_hash, name, company)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO NOTHING`,
    ['admin@test.com', hash, 'John Andre', 'Storfjord AS']
  )

  // translations moved to translations.js, no need for db

  console.log('seed complete')
  await pool.end()
}

seed().catch(err => {
  console.error(err)
  process.exit(1)
})
