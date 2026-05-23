import contactBackground from '../assets/dishes/hero-1.webp'
import { contactInfo } from '../data/contactInfo'
import ReservationForm from './ReservationForm'
import './ContactSection.css'

function ContactSection() {
  return (
    <section
      className="contact-section"
      id="reservations"
      style={{ '--contact-bg': `url(${contactBackground})` }}
    >
      <div className="contact-inner">
        <p className="section-label">Reservations & enquiries</p>
        <h2>Contact Us</h2>

        <div className="contact-layout">
          <aside className="contact-details">
            <div>
              <span>Email</span>
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </div>
            <div>
              <span>Phone</span>
              <a href={`tel:${contactInfo.phone.replaceAll(' ', '')}`}>
                {contactInfo.phone}
              </a>
            </div>
            <div>
              <span>Address</span>
              <p>{contactInfo.address}</p>
            </div>
            <div>
              <span>Opening Hours</span>
              {contactInfo.openingHours.map((hours) => (
                <p key={hours}>{hours}</p>
              ))}
            </div>
            <div className="booking-note">
              <span>Private Dining</span>
              <p>{contactInfo.bookingNote}</p>
            </div>
          </aside>

          <ReservationForm />
        </div>
      </div>
    </section>
  )
}

export default ContactSection
