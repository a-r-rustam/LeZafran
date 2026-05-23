import './Navbar.css'

function Navbar({
  activePage,
  orderCount,
  onShowHome,
  onShowOrders,
}) {
  return (
    <header className="navbar">
      <button className="navbar-brand" type="button" onClick={onShowHome}>
        MAISON NOIR
      </button>

      <nav aria-label="Primary">
        <a href="#restaurant" onClick={onShowHome}>
          The Restaurant
        </a>
        <a href="#menu" onClick={onShowHome}>
          The Menu
        </a>
        <a href="#order-setup" onClick={onShowHome}>
          Reservations
        </a>
        <a href="#contact" onClick={onShowHome}>
          Contact
        </a>
      </nav>

      <div className="navbar-actions">
        <button
          className={`navbar-orders ${activePage === 'orders' ? 'is-active' : ''}`}
          type="button"
          onClick={onShowOrders}
        >
          My orders <span>{orderCount}</span>
        </button>

        <a
          className="navbar-order"
          href={activePage === 'home' ? '#order-setup' : '#home'}
          onClick={onShowHome}
        >
          Book a Table
        </a>
      </div>
    </header>
  )
}

export default Navbar
