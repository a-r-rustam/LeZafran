import logo from '../assets/logo/LeZafranLogo.png'
import './Navbar.css'

function Navbar({
  activePage,
  orderCount,
  onNavigateHome,
  onNavigateMenu,
  onNavigateOrders,
  onNavigateReservations,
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
        <button
          className={activePage === 'reservations' ? 'is-active' : ''}
          type="button"
          onClick={onNavigateReservations}
        >
          Reservations
        </button>
        <button type="button" onClick={() => onNavigateHome('reservations')}>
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
          onClick={onNavigateReservations}
        >
          Book a Table
        </button>
      </div>
    </header>
  )
}

export default Navbar
