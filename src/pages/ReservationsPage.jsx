import { useState } from 'react'
import Footer from '../components/Footer'
import ReservationForm from '../components/ReservationForm'
import { contactInfo } from '../data/contactInfo'
import './ReservationsPage.css'

const salons = ['Saffron Salon', 'Noir Courtyard', 'Velvet Room', 'Amber Alcove']

function ReservationsPage({
  onClearCanceledReservation,
  onNavigateMenu,
  onNavigateOrders,
  onStartReservationCheckout,
  reservations,
}) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  function moveParallax(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 18
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 18

    setParallax({ x, y })
  }

  function resetParallax() {
    setParallax({ x: 0, y: 0 })
  }

  return (
    <main className="reservations-page">
      <section
        className="reservation-mansion-hero"
        onMouseLeave={resetParallax}
        onMouseMove={moveParallax}
        style={{
          '--parallax-x': `${parallax.x}px`,
          '--parallax-y': `${parallax.y}px`,
        }}
      >
        <div className="mansion-sky" aria-hidden="true" />
        <div className="mansion-building" aria-hidden="true">
          <span className="mansion-roof" />
          <span className="mansion-window window-one" />
          <span className="mansion-window window-two" />
          <span className="mansion-window window-three" />
          <span className="mansion-column column-one" />
          <span className="mansion-column column-two" />
          <span className="mansion-column column-three" />
          <span className="mansion-column column-four" />
          <span className="mansion-door" />
        </div>
        <div className="mansion-foreground" aria-hidden="true" />

        <div className="reservation-hero-content">
          <p className="section-label">LeZafran reservations</p>
          <h1>Reserved evenings inside the house of saffron.</h1>
          <p>
            View your confirmed table reservations, arrival details, and private
            dining options in one polished place.
          </p>
          <div className="reservation-hero-actions">
            <button type="button" onClick={onNavigateMenu}>
              Reserve through menu
            </button>
            <button type="button" onClick={onNavigateOrders}>
              View all orders
            </button>
          </div>
        </div>
      </section>

      <section className="reservation-records-section">
        <div className="reservation-records-heading">
          <p className="section-label">Your table reservations</p>
          <h2>Reservation details</h2>
          <p>
            These details are only shown here so the main orders page stays
            simple.
          </p>
        </div>

        {reservations.length > 0 ? (
          <div className="reservation-detail-grid">
            {reservations.map((reservation, index) => (
              <article
                className={`reservation-detail-card ${
                  reservation.status === 'Canceled' ? 'is-canceled' : ''
                }`}
                key={reservation.id}
              >
                <div className="reservation-detail-head">
                  <span>{reservation.status || 'Confirmed'}</span>
                  <strong>{reservation.id}</strong>
                </div>

                <h3>{salons[index % salons.length]}</h3>

                <dl>
                  <div>
                    <dt>Guest</dt>
                    <dd>{reservation.customer.name}</dd>
                  </div>
                  <div>
                    <dt>Arrival time</dt>
                    <dd>{reservation.dining.time}</dd>
                  </div>
                  <div>
                    <dt>Party size</dt>
                    <dd>{reservation.dining.guests || '1'} guests</dd>
                  </div>
                  <div>
                    <dt>Reserved on</dt>
                    <dd>
                      {new Date(reservation.createdAt).toLocaleDateString()}
                    </dd>
                  </div>
                </dl>

                <div className="reservation-extra-details">
                  <p>
                    <strong>Arrival window:</strong> Your table is held for 15
                    minutes after the selected time.
                  </p>
                  <p>
                    <strong>Dress note:</strong> Smart evening attire is
                    recommended for the dining rooms.
                  </p>
                  <p>
                    <strong>Chef note:</strong> Ask the host about saffron
                    pairings for your selected courses.
                  </p>
                  <p>
                    <strong>Cancellation:</strong> Confirmed cancellations
                    refund 30% of the total cost.
                  </p>
                </div>

                <ul>
                  {reservation.items.map((item) => (
                    <li key={item.id}>
                      <span>
                        {item.quantity} x {item.name}
                      </span>
                      <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                    </li>
                  ))}
                </ul>

                {reservation.status === 'Canceled' ? (
                  <button
                    className="clear-reservation-detail-button"
                    type="button"
                    onClick={() => onClearCanceledReservation(reservation.id)}
                  >
                    Clear canceled reservation
                  </button>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <div className="reservation-empty-card">
            <h3>No table reservations yet</h3>
            <p>
              Choose Dine-in on the menu page, add dishes, and confirm your
              mock reservation to see it here.
            </p>
            <button type="button" onClick={onNavigateMenu}>
              Start a reservation
            </button>
          </div>
        )}
      </section>

      <section className="private-dining-section">
        <div className="private-dining-copy">
          <p className="section-label">Private dining</p>
          <h2>For groups of 10 and onward.</h2>
          <p>
            Host a family dinner, corporate tasting, or celebration with a
            French-Pakistani menu built around saffron, spice, and quiet
            service.
          </p>

          <div className="private-dining-details">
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
              <span>Includes</span>
              <p>Private host, custom seating, chef consultation, and desserts.</p>
            </div>
          </div>
        </div>

        <ReservationForm
          confirmationTitle="Your private dining request has been received."
          defaultDiningType="Private Dining"
          defaultGuests={10}
          diningOptions={['Private Dining', "Chef's Tasting"]}
          minGuests={10}
          onSubmitReservation={onStartReservationCheckout}
          submitLabel="Request private dining"
        />
      </section>

      <Footer onNavigateMenu={onNavigateMenu} />
    </main>
  )
}

export default ReservationsPage
