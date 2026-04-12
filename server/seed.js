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
  const userResult = await pool.query(
    `INSERT INTO users (email, password_hash, name, company)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email
     RETURNING id`,
    ['admin@test.com', hash, 'John Andre', 'Storfjord AS']
  )
  const userId = userResult.rows[0].id

  // products
  const products = [
    { article_no: '1001', name: 'Website Development', in_price: 15000, price: 25000, unit: 'project', in_stock: 0, description: 'Full website development service' },
    { article_no: '1002', name: 'Logo Design', in_price: 2000, price: 5000, unit: 'piece', in_stock: 0, description: 'Professional logo design' },
    { article_no: '1003', name: 'Hosting Monthly', in_price: 50, price: 149, unit: 'month', in_stock: 999, description: 'Web hosting service' },
    { article_no: '1004', name: 'SSL Certificate', in_price: 20, price: 75, unit: 'year', in_stock: 500, description: 'SSL cert annual' },
    { article_no: '1005', name: 'Consulting', in_price: 300, price: 850, unit: 'hour', in_stock: 0, description: 'IT consulting per hour' },
    { article_no: '1006', name: 'Domain Registration', in_price: 90, price: 199, unit: 'year', in_stock: 0, description: 'Domain name registration' },
    { article_no: '1007', name: 'Email Setup', in_price: 0, price: 500, unit: 'piece', in_stock: 0, description: 'Business email configuration' },
    { article_no: '1008', name: 'SEO Optimization', in_price: 1200, price: 3500, unit: 'project', in_stock: 0, description: 'Search engine optimization' },
    { article_no: '1009', name: 'Business Cards', in_price: 150, price: 450, unit: 'pack', in_stock: 50, description: '250 pcs business cards' },
    { article_no: '1010', name: 'Photography', in_price: 400, price: 1200, unit: 'session', in_stock: 0, description: 'Product photography session' },
    { article_no: '1011', name: 'Social Media Management', in_price: 2000, price: 4500, unit: 'month', in_stock: 0, description: 'Monthly social media management' },
    { article_no: '1012', name: 'Flyer Design', in_price: 300, price: 800, unit: 'piece', in_stock: 0, description: 'A4 flyer design' },
    { article_no: '1013', name: 'Server Maintenance', in_price: 500, price: 1500, unit: 'month', in_stock: 0, description: 'Monthly server maintenance' },
    { article_no: '1014', name: 'Mobile App Development', in_price: 25000, price: 55000, unit: 'project', in_stock: 0, description: 'iOS/Android app development' },
    { article_no: '1015', name: 'Database Migration', in_price: 3000, price: 8000, unit: 'project', in_stock: 0, description: 'Database migration service' },
    { article_no: '1016', name: 'USB Drive 32GB', in_price: 45, price: 120, unit: 'piece', in_stock: 200, description: 'Branded USB drive' },
    { article_no: '1017', name: 'Printer Paper A4', in_price: 25, price: 55, unit: 'pack', in_stock: 350, description: '500 sheets A4 paper' },
    { article_no: '1018', name: 'Toner Cartridge', in_price: 180, price: 399, unit: 'piece', in_stock: 45, description: 'HP LaserJet toner' },
    { article_no: '1019', name: 'Webcam HD', in_price: 250, price: 595, unit: 'piece', in_stock: 30, description: 'HD webcam for conferencing' },
    { article_no: '1020', name: 'Office Chair', in_price: 1200, price: 2999, unit: 'piece', in_stock: 12, description: 'Ergonomic office chair' },
    { article_no: '1021', name: 'Newsletter Setup', in_price: 0, price: 750, unit: 'piece', in_stock: 0, description: 'Email newsletter configuration' },
    { article_no: '1022', name: 'API Integration', in_price: 2000, price: 6000, unit: 'project', in_stock: 0, description: 'Third party API integration' },
  ]

  for (const p of products) {
    await pool.query(
      `INSERT INTO products (user_id, article_no, name, in_price, price, unit, in_stock, description)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT DO NOTHING`,
      [userId, p.article_no, p.name, p.in_price, p.price, p.unit, p.in_stock, p.description]
    )
  }

  console.log('seed complete - inserted ' + products.length + ' products')
  await pool.end()
}

seed().catch(err => {
  console.error(err)
  process.exit(1)
})
