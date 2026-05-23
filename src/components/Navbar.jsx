import logo from '../assets/logo/LeZafranLogo.png'
import './Navbar.css'

function Navbar({
  activePage,
  orderCount,
  onNavigateHome,
  onNavigateMenu,
  onNavigateOrders,
}) {
  return (
    <header className="navbar">
      <button
        className="navbar-brand"
        type="button"
        onClick={() => onNavigateHome('home')}
      >
        <img src={logo} alt="LeZafran" />
      </button>

      <nav aria-label="Primary">
        <button type="button" onClick={() => onNavigateHome('restaurant')}>
          The Restaurant
        </button>
        <button type="button" onClick={onNavigateMenu}>
          The Menu
        </button>
        <button type="button" onClick={() => onNavigateHome('reservations')}>
          Reservations
        </button>
        <button type="button" onClick={() => onNavigateHome('contact')}>
          Contact
        </button>
      </nav>

      <div className="navbar-actions">
        <button
          className={`navbar-orders ${activePage === 'orders' ? 'is-active' : ''}`}
          type="button"
          onClick={onNavigateOrders}
        >
          My orders <span>{orderCount}</span>
        </button>

        <button
          className="navbar-order"
          type="button"
          onClick={() => onNavigateHome('reservations')}
        >
          Book a Table
        </button>
      </div>
    </header>
  )
}

export default Navbar
