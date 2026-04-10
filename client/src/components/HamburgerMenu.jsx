import './HamburgerMenu.css'

function HamburgerMenu({ isOpen, onClose, items }) {
  if (!isOpen) return null

  return (
    <>
      <div className="hamburger-overlay" onClick={onClose} />
      <div className={`hamburger-menu ${isOpen ? 'open' : ''}`}>
        <ul>
          {items.map((item, i) => (
            <li key={i}>
              <a href={item.href || '#'}>{item.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default HamburgerMenu
