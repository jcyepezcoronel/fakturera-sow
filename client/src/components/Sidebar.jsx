import './Sidebar.css'

function Sidebar({ user, onLogout, t }) {
  const initials = user && user.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase()
    : '??'

  const menuItems = [
    { label: t['menu.invoices'] || 'Invoices', icon: '📄' },
    { label: t['menu.customers'] || 'Customers', icon: '👤' },
    { label: t['menu.my_business'] || 'My Business', icon: '🏢' },
    { label: t['menu.invoice_journal'] || 'Invoice Journal', icon: '📒' },
    { label: t['menu.price_list'] || 'Price List', icon: '💰', active: true },
    { label: t['menu.multiple_invoicing'] || 'Multiple Invoicing', icon: '📋' },
    { label: t['menu.unpaid_invoices'] || 'Unpaid Invoices', icon: '⚠' },
    { label: t['menu.offer'] || 'Offer', icon: '✉' },
    { label: t['menu.inventory_control'] || 'Inventory Control', icon: '📦', disabled: true },
    { label: t['menu.member_invoicing'] || 'Member Invoicing', icon: '👥', disabled: true },
    { label: t['menu.import_export'] || 'Import/Export', icon: '↔' },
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
          <span>{t['menu.logout'] || 'Log out'}</span>
        </li>
      </ul>
    </div>
  )
}

export default Sidebar
