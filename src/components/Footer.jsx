import './Footer.css'

function Footer() {
  return (
    <footer className="footer-section" id="contact">
      <div>
        <strong>MAISON NOIR</strong>
        <p>Refined French cuisine, tasting menus, private dining, and reservations.</p>
      </div>

      <nav aria-label="Footer">
        <a href="#restaurant">The Restaurant</a>
        <a href="#menu">The Menu</a>
        <a href="#order-setup">Reservations</a>
        <a href="#cart">Checkout</a>
      </nav>
    </footer>
  )
}

export default Footer
