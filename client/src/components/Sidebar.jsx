import './Sidebar.css'

function Sidebar({ user, onLogout }) {
  const initials = user && user.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase()
    : '??'

  const menuItems = [
    { label: 'Invoices', icon: '📄' },
    { label: 'Customers', icon: '👤' },
    { label: 'My Business', icon: '🏢' },
    { label: 'Invoice Journal', icon: '📒' },
    { label: 'Price List', icon: '💰', active: true },
    { label: 'Multiple Invoicing', icon: '📋' },
    { label: 'Unpaid Invoices', icon: '⚠' },
    { label: 'Offer', icon: '✉' },
    { label: 'Inventory Control', icon: '📦', disabled: true },
    { label: 'Member Invoicing', icon: '👥', disabled: true },
    { label: 'Import/Export', icon: '↔' },
  ]

  return (
    <div className="sidebar">
      <div className="sidebar-user">
        <div className="user-avatar">{initials}</div>
        <div className="user-name">{user?.name || 'User'}</div>
        <div className="user-company">{user?.company || ''}</div>
      </div>

      <div className="menu-label">Menu</div>

      <ul className="menu-items">
        {menuItems.map((item, i) => (
          <li
            key={i}
            className={
              'menu-item' +
              (item.active ? ' active' : '') +
              (item.disabled ? ' disabled' : '')
            }
            onClick={() => {/* dummy */}}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </li>
        ))}
        <li className="menu-item" onClick={onLogout}>
          <span>🚪</span>
          <span>Log out</span>
        </li>
      </ul>
    </div>
  )
}

export default Sidebar
