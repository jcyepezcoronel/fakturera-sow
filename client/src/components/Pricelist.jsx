import { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import './Pricelist.css'

function Pricelist() {
  const [products, setProducts] = useState([])
  const [activeRow, setActiveRow] = useState(null)
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')
  const [user, setUser] = useState(null)
  // const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      window.location.href = '/login'
      return
    }

    fetch('/api/products', {
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem('token')
      }
    })
      .then(res => {
        if (res.status === 401) {
          window.location.href = '/login'
          return null
        }
        return res.json()
      })
      .then(data => {
        if (data && data.products) {
          setProducts(data.products)
        }
      })
      .catch(err => console.error('fetch products failed', err))

    // fetch user info
    fetch('/api/auth/me', {
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem('token')
      }
    })
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(err => console.error('fetch user failed', err))
  }, [])

  const toggleLang = () => {
    const next = lang === 'en' ? 'sv' : 'en'
    setLang(next)
    localStorage.setItem('lang', next)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('lang')
    window.location.href = '/login'
  }

  const handleFieldChange = (index, field, value) => {
    const updated = [...products]
    updated[index] = { ...updated[index], [field]: value }
    setProducts(updated)
  }

  const handleBlurSave = (index) => {
    const product = products[index]
    fetch('/api/products/' + product.id, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + localStorage.getItem('token')
      },
      body: JSON.stringify({
        article_no: product.article_no,
        name: product.name,
        in_price: product.in_price,
        price: product.price,
        unit: product.unit,
        in_stock: product.in_stock,
        description: product.description
      })
    })
      .then(res => res.json())
      .then(data => {
        console.log('saved', data)
      })
      .catch(err => console.error('save failed', err))
  }

  const flagUrl = lang === 'en'
    ? 'https://storage.123fakturere.no/public/flags/GB.png'
    : 'https://storage.123fakturere.no/public/flags/SE.png'

  const langLabel = lang === 'en' ? 'English' : 'Svenska'

  return (
    <div className="pricelist-wrapper">
      <Sidebar user={user || {}} onLogout={handleLogout} />

      <div className="pricelist-page">
        <div className="pricelist-header">
          <button className="hamburger-btn">&#9776;</button>
          <div className="header-right">
            <button className="header-lang" onClick={toggleLang}>
              {langLabel}
              <img src={flagUrl} alt="flag" />
            </button>
          </div>
        </div>

        <div className="search-area">
          <input
            className="search-input"
            type="text"
            placeholder="Search Article No ..."
          />
          <input
            className="search-input"
            type="text"
            placeholder="Search Product ..."
          />
        </div>

        <div className="action-buttons">
          <button className="action-btn add">
            + New Product
          </button>
          <button className="action-btn">
            🖨 Print List
          </button>
          <button className="action-btn">
            ⚙ Advanced
          </button>
        </div>

        <div className="column-headers">
          <span className="col-arrow"></span>
          <span className="col-article">Article No</span>
          <span className="col-name">Product / Service</span>
          <span className="col-inprice">In Price</span>
          <span className="col-price">Price</span>
          <span className="col-unit">Unit</span>
          <span className="col-stock">In Stock</span>
          <span className="col-desc">Description</span>
          <span className="col-actions"></span>
        </div>

        <div className="product-list">
          {products.length === 0 && <p style={{ color: '#999', padding: '20px 0' }}>No products found.</p>}
          {products.map((product, i) => (
            <div
              key={product.id}
              className={'product-row' + (activeRow === i ? ' active' : '')}
              onClick={() => setActiveRow(i)}
            >
              <span className="row-arrow col-arrow">
                {activeRow === i ? '→' : ''}
              </span>
              <input
                className="field-input col-article"
                type="text"
                value={product.article_no || ''}
                onChange={e => handleFieldChange(i, 'article_no', e.target.value)}
                onBlur={() => handleBlurSave(i)}
              />
              <input
                className="field-input col-name"
                type="text"
                value={product.name || ''}
                onChange={e => handleFieldChange(i, 'name', e.target.value)}
                onBlur={() => handleBlurSave(i)}
              />
              <input
                className="field-input col-inprice"
                type="text"
                value={product.in_price != null ? product.in_price : ''}
                onChange={e => handleFieldChange(i, 'in_price', e.target.value)}
                onBlur={() => handleBlurSave(i)}
              />
              <input
                className="field-input col-price"
                type="text"
                value={product.price != null ? product.price : ''}
                onChange={e => handleFieldChange(i, 'price', e.target.value)}
                onBlur={() => handleBlurSave(i)}
              />
              <input
                className="field-input col-unit"
                type="text"
                value={product.unit || ''}
                onChange={e => handleFieldChange(i, 'unit', e.target.value)}
                onBlur={() => handleBlurSave(i)}
              />
              <input
                className="field-input col-stock"
                type="text"
                value={product.in_stock != null ? product.in_stock : ''}
                onChange={e => handleFieldChange(i, 'in_stock', e.target.value)}
                onBlur={() => handleBlurSave(i)}
              />
              <input
                className="field-input col-desc"
                type="text"
                value={product.description || ''}
                onChange={e => handleFieldChange(i, 'description', e.target.value)}
                onBlur={() => handleBlurSave(i)}
              />
              <button className="dots-btn col-actions">...</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Pricelist
