import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import HamburgerMenu from './HamburgerMenu'
import { api } from '../api'
import './Login.css'

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('lang') || 'en'
  })
  const [formError, setFormError] = useState({ field: null, message: '' })
  const [menuOpen, setMenuOpen] = useState(false)
  const [t, setT] = useState({})

  useEffect(() => {
    fetch(api(`/api/translations?lang=${lang}`))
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError({ field: null, message: '' })

    if (!validateEmail(email)) {
      setFormError({ field: 'email', message: t['login.email_validation'] })
      return
    }

    console.log('logging in...')

    try {
      const res = await fetch(api('/api/auth/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setFormError({ field: 'general', message: data.error || 'Login failed' })
        return
      }

      localStorage.setItem('token', data.token)
      navigate('/pricelist')
    } catch (err) {
      setFormError({ field: 'general', message: 'Something went wrong. Try again.' })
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
    { label: t['nav.home'], href: '#' },
    { label: t['nav.order'], href: '#' },
    { label: t['nav.customers'], href: '#' },
    { label: t['nav.about'], href: '#' },
    { label: t['nav.contact'], href: '#' },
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

      <div className="login-card">
        <h2>{t['login.title'] || 'Log in'}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t['login.email_label']}</label>
            <div className="input-wrapper">
              <input
                type="text"
                placeholder={t['login.email_placeholder']}
                value={email}
                onChange={(e) => { setEmail(e.target.value); setFormError({ field: null, message: '' }); }}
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
            {formError.field === 'email' ? <span className="email-error">{formError.message}</span> : null}
          </div>

          <div className="form-group">
            <label>{t['login.password_label']}</label>
            <div className="input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder={t['login.password_placeholder']}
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

          {formError.field === 'general' && <p className="login-error">{formError.message}</p>}

          <button type="submit" className="login-btn">{t['login.submit'] || 'Log in'}</button>
        </form>

        <div className="login-links">
          <a href="#">{t['login.register']}</a>
          <a href="#">{t['login.forgot_password']}</a>
        </div>
      </div>

      <footer className="login-footer">
        <div className="footer-brand">{t['footer.brand']}</div>
        <div className="footer-links">
          <a href="#">{t['nav.home']}</a>
          <a href="#">{t['nav.order']}</a>
          <a href="#">{t['nav.contact']}</a>
        </div>
        <div className="footer-copyright">{t['footer.copyright']}</div>
      </footer>
    </div>
  )
}

export default Login
