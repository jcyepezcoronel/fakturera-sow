import { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import { api } from '../api'
import './Pricelist.css'

function Pricelist() {
  const [products, setProducts] = useState([])
  const [activeRow, setActiveRow] = useState(null)
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')
  const [user, setUser] = useState(null)
  const [t, setT] = useState({})
  const [openMenu, setOpenMenu] = useState(null)

  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!token) {
      window.location.href = '/login'
      return
    }

    fetch(api('/api/products'), {
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(res => {
        if (res.status === 401) {
          window.location.href = '/login'
          return null
        }
        return res.json()
      })
      .then(data => {
        if (data && data.products) setProducts(data.products)
      })
      .catch(err => console.error('fetch products failed', err))

    fetch(api('/api/auth/me'), {
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(err => console.error('fetch user failed', err))
  }, [])

  // fetch translations
  useEffect(() => {
    fetch(api(`/api/translations?lang=${lang}`))
      .then(res => res.json())
      .then(data => setT(data))
      .catch(err => console.error(err))
  }, [lang])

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
    fetch(api('/api/products/' + product.id), {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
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
      .catch(err => console.error('save failed', err))
  }

  const handleAddProduct = () => {
    fetch(api('/api/products'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify({ name: '', article_no: '', price: 0 })
    })
      .then(res => res.json())
      .then(newProduct => {
        setProducts([newProduct, ...products])
        setActiveRow(0)
      })
      .catch(err => console.error('create failed', err))
  }

  const handleDelete = (index) => {
    const product = products[index]
    if (!confirm('Delete this product?')) return
    fetch(api('/api/products/' + product.id), {
      method: 'DELETE',
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(res => {
        if (res.ok) {
          const updated = products.filter((_, i) => i !== index)
          setProducts(updated)
          setActiveRow(null)
        }
      })
      .catch(err => console.error('delete failed', err))
  }

  const flagUrl = lang === 'en'
    ? 'https://storage.123fakturere.no/public/flags/GB.png'
    : 'https://storage.123fakturere.no/public/flags/SE.png'

  const langLabel = lang === 'en' ? 'English' : 'Svenska'

  return (
    <div className="pricelist-wrapper">
      <Sidebar user={user || {}} onLogout={handleLogout} t={t} />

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
            placeholder={t['pricelist.search_article'] || 'Search Article No ...'}
          />
          <input
            className="search-input"
            type="text"
            placeholder={t['pricelist.search_product'] || 'Search Product ...'}
          />
        </div>

        <div className="action-buttons">
          <button className="action-btn add" onClick={handleAddProduct}>
            + {t['pricelist.new_product'] || 'New Product'}
          </button>
          <button className="action-btn">
            🖨 {t['pricelist.print_list'] || 'Print List'}
          </button>
          <button className="action-btn">
            ⚙ {t['pricelist.advanced_mode'] || 'Advanced'}
          </button>
        </div>

        <div className="column-headers">
          <span className="col-arrow"></span>
          <span className="col-article">{t['pricelist.article_no'] || 'Article No.'}</span>
          <span className="col-name">{t['pricelist.product_service'] || 'Product/Service'}</span>
          <span className="col-inprice">{t['pricelist.in_price'] || 'In Price'}</span>
          <span className="col-price">{t['pricelist.price'] || 'Price'}</span>
          <span className="col-unit">{t['pricelist.unit'] || 'Unit'}</span>
          <span className="col-stock">{t['pricelist.in_stock'] || 'In Stock'}</span>
          <span className="col-desc">{t['pricelist.description'] || 'Description'}</span>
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
              <div className="dots-wrapper col-actions">
                <button className="dots-btn" onClick={(e) => { e.stopPropagation(); setOpenMenu(openMenu === i ? null : i); }}>...</button>
                {openMenu === i && (
                  <div className="dots-menu">
                    <button onClick={(e) => { e.stopPropagation(); setOpenMenu(null); setActiveRow(i); }}>Edit</button>
                    <button onClick={(e) => { e.stopPropagation(); setOpenMenu(null); handleDelete(i); }}>Delete</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Pricelist
