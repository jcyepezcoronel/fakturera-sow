import { useState, useEffect } from 'react'
import './Pricelist.css'

function Pricelist() {
  const [products, setProducts] = useState([])
  const [activeRow, setActiveRow] = useState(null)
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')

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
  }, [])

  const toggleLang = () => {
    const next = lang === 'en' ? 'sv' : 'en'
    setLang(next)
    localStorage.setItem('lang', next)
  }

  const flagUrl = lang === 'en'
    ? 'https://storage.123fakturere.no/public/flags/GB.png'
    : 'https://storage.123fakturere.no/public/flags/SE.png'

  const langLabel = lang === 'en' ? 'English' : 'Svenska'

  // TODO: implement search
  return (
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
        <span style={{ width: '20px' }}></span>
        <span style={{ flex: 2 }}>Product / Service</span>
        <span style={{ width: '100px', textAlign: 'right' }}>Price</span>
        <span style={{ width: '30px' }}></span>
      </div>

      <div className="product-list">
        {products.length === 0 && <p style={{ color: '#999', padding: '20px 0' }}>No products found.</p>}
        {products.map((product, i) => (
          <div
            key={product.id}
            className="product-row"
            onClick={() => setActiveRow(i)}
          >
            <span className="row-arrow">
              {activeRow === i ? '→' : ''}
            </span>
            <input
              className="name-field"
              type="text"
              defaultValue={product.name || ''}
              readOnly
            />
            <input
              className="price-field"
              type="text"
              defaultValue={product.price != null ? product.price : ''}
              readOnly
            />
            <button className="dots-btn">...</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Pricelist
