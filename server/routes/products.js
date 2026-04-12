const express = require('express')
const pool = require('../db')
const auth = require('../middleware/auth')

const router = express.Router()

// get all products
router.get('/', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY created_at DESC')
    res.json({ products: result.rows })
  } catch (err) {
    console.error('Failed to fetch products:', err)
    res.status(500).json({ error: 'Failed to fetch products' })
  }
})

// create product
router.post('/', auth, async (req, res) => {
  const { article_no, name, in_price, price, unit, in_stock, description } = req.body
  try {
    const result = await pool.query(
      `INSERT INTO products (user_id, article_no, name, in_price, price, unit, in_stock, description)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [req.user.id, article_no || '', name || 'New product', in_price || 0, price || 0, unit || '', in_stock || 0, description || '']
    )
    res.json(result.rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to create' })
  }
})

// delete product
router.delete('/:id', auth, async (req, res) => {
  const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [req.params.id])
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Not found' })
  }
  res.json({ deleted: true })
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
