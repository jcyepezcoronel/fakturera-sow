import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import HamburgerMenu from './HamburgerMenu'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('lang') || 'en'
  })
  const [error, setError] = useState('')
  const [emailError, setEmailError] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [t, setT] = useState({})

  // fetch translations
  useEffect(() => {
    fetch(`/api/translations?lang=${lang}`)
      .then(res => res.json())
      .then(data => setT(data))
      .catch(err => console.error('Failed to load translations', err))
  }, [lang])

  useEffect(() => {
    localStorage.setItem('lang', lang)
  }, [lang])

  const toggleLang = () => {
    setLang(lang === 'en' ? 'sv' : 'en')
  }

  const validateEmail = (email) => {
    return email.includes('@') && email.includes('.')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setEmailError(false)

    if (!validateEmail(email)) {
      setEmailError(true)
      return
    }

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Login failed')
        return
      }

      localStorage.setItem('token', data.token)
      navigate('/pricelist')
    } catch (err) {
      setError('Something went wrong. Try again.')
    }
  }

  const flagUrl = lang === 'en'
    ? 'https://storage.123fakturere.no/public/flags/GB.png'
    : 'https://storage.123fakturere.no/public/flags/SE.png'

  const nextLangLabel = lang === 'en' ? 'Svenska' : 'English'
  const nextFlagUrl = lang === 'en'
    ? 'https://storage.123fakturere.no/public/flags/SE.png'
    : 'https://storage.123fakturere.no/public/flags/GB.png'

  const navItems = [
    { label: t['nav.home'] || 'Home', href: '#' },
    { label: t['nav.order'] || 'Order', href: '#' },
    { label: t['nav.customers'] || 'Our Customers', href: '#' },
    { label: t['nav.about'] || 'About us', href: '#' },
    { label: t['nav.contact'] || 'Contact Us', href: '#' },
  ]

  return (
    <div className="login-page">
      {/* Desktop nav */}
      <nav className="login-nav">
        <div className="nav-left">
          <img
            src="https://storage.123fakturera.se/public/icons/diamond.png"
            alt="logo"
            className="logo"
          />
        </div>
        <div className="nav-right">
          <ul className="nav-links">
            {navItems.map((item, i) => (
              <li key={i}><a href={item.href}>{item.label}</a></li>
            ))}
            <li>
              <button className="lang-switcher" onClick={toggleLang}>
                {nextLangLabel}
                <img src={nextFlagUrl} alt="flag" />
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile header */}
      <div className="mobile-header">
        <button className="hamburger" onClick={() => setMenuOpen(true)}>&#9776;</button>
        <button className="lang-switcher" onClick={toggleLang}>
          {nextLangLabel}
          <img src={nextFlagUrl} alt="flag" />
        </button>
      </div>

      <HamburgerMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={navItems}
      />

      {/* Login card */}
      <div className="login-card">
        <h2>{t['login.title'] || 'Log in'}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t['login.email_label'] || 'Enter your email address'}</label>
            <div className="input-wrapper">
              <input
                type="text"
                placeholder={t['login.email_placeholder'] || 'Email address'}
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailError(false); }}
              />
              {email.length > 0 && (
                <button
                  type="button"
                  className="clear-btn"
                  onClick={() => setEmail('')}
                >
                  &times;
                </button>
              )}
            </div>
            {emailError && <span className="email-error">{t['login.email_validation'] || 'Please enter a valid email address'}</span>}
          </div>

          <div className="form-group">
            <label>{t['login.password_label'] || 'Enter your password'}</label>
            <div className="input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder={t['login.password_placeholder'] || 'Password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'hide' : 'show'}
              </button>
            </div>
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-btn">{t['login.submit'] || 'Log in'}</button>
        </form>

        <div className="login-links">
          <a href="#">{t['login.register'] || 'Register'}</a>
          <a href="#">{t['login.forgot_password'] || 'Forgotten password?'}</a>
        </div>
      </div>

      {/* Footer */}
      <footer className="login-footer">
        <div className="footer-brand">{t['footer.brand'] || '123 Fakturera'}</div>
        <div className="footer-links">
          <a href="#">{t['nav.home'] || 'Home'}</a>
          <a href="#">{t['nav.order'] || 'Order'}</a>
          <a href="#">{t['nav.contact'] || 'Contact Us'}</a>
        </div>
        <div className="footer-copyright">{t['footer.copyright'] || '© Lättfaktura, CRO no. 638137, 2025. All rights reserved.'}</div>
      </footer>
    </div>
  )
}

export default Login
