const express = require('express')
const pool = require('../db')
const auth = require('../middleware/auth')

const router = express.Router()

// get all products
router.get('/', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY id')
    res.json({ products: result.rows })
  } catch (err) {
    console.error('Failed to fetch products:', err)
    res.status(500).json({ error: 'Failed to fetch products' })
  }
})

// update product
router.put('/:id', auth, async (req, res) => {
  console.log('updating product', req.params.id)

  const fields = ['article_no', 'name', 'in_price', 'price', 'unit', 'in_stock', 'description']
  const updates = []
  const values = []
  let idx = 1

  for (const field of fields) {
    if (req.body[field] !== undefined) {
      updates.push(`${field} = $${idx}`)
      values.push(req.body[field])
      idx++
    }
  }

  if (updates.length === 0) {
    return res.status(400).json({ error: 'No fields to update' })
  }

  updates.push(`updated_at = NOW()`)
  values.push(req.params.id)

  const query = `UPDATE products SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`
  const result = await pool.query(query, values)

  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Product not found' })
  }

  res.json(result.rows[0])
})

module.exports = router
