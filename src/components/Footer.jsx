import './Footer.css'

function Footer({ onNavigateMenu }) {
  function handleMenuClick() {
    if (onNavigateMenu) {
      onNavigateMenu()
    }
  }

  return (
    <footer className="footer-section" id="contact">
      <div>
        <strong>LeZafran</strong>
        <p>
          French-inspired Pakistani fine dining, tasting menus, private dining,
          and reservations.
        </p>
      </div>

      <nav aria-label="Footer">
        <a href="#restaurant">The Restaurant</a>
        <button type="button" onClick={handleMenuClick}>
          The Menu
        </button>
        <a href="#reservations">Reservations</a>
        <a href="#reservations">Contact</a>
      </nav>
    </footer>
  )
}

export default Footer
