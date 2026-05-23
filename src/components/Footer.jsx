import footerBackground from '../assets/dishes/hero-1.webp'
import logo from '../assets/logo/LeZafranLogo.png'
import { contactInfo } from '../data/contactInfo'
import './Footer.css'

const instagramUrl = 'https://www.instagram.com/ar___rustam/'

function Footer() {
  return (
    <footer
      className="footer-section"
      id="contact"
      style={{ '--footer-bg': `url(${footerBackground})` }}
    >
      <div className="footer-overlay">
        <div className="footer-inner">
          <section className="footer-column footer-brand-column">
            <div className="footer-logo-badge">
              <img src={logo} alt="LeZafran" />
            </div>
            <div>
              <strong className="footer-brand-name">LeZafran</strong>
              <p>
                French-Pakistani fine dining shaped by saffron, spice, and
                Parisian technique.
              </p>
            </div>
          </section>

          <address className="footer-column footer-contact">
            <h2>Visit</h2>
            <p>{contactInfo.address}</p>
            <a href={`tel:${contactInfo.phone.replaceAll(' ', '')}`}>
              {contactInfo.phone}
            </a>
            <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
          </address>

          <section className="footer-column footer-hours">
            <h2>Opening Hours</h2>
            {contactInfo.openingHours.map((hours) => (
              <p key={hours}>{hours}</p>
            ))}

            <a
              className="footer-instagram"
              href={instagramUrl}
              rel="noreferrer"
              target="_blank"
            >
              <span className="instagram-icon" aria-hidden="true" />
              Instagram
            </a>
          </section>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 LeZafran. All rights reserved.</span>
      </div>
    </footer>
  )
}

export default Footer
