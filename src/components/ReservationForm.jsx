import { useState } from 'react'
import './ReservationForm.css'

function createEmptyReservation(defaultGuests, defaultDiningType) {
  return {
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: String(defaultGuests),
    diningType: defaultDiningType,
    requests: '',
  }
}

function ReservationForm({
  confirmationTitle = 'Your table request has been received.',
  defaultDiningType = 'Regular Dining',
  defaultGuests = 2,
  diningOptions = ['Regular Dining', "Chef's Tasting", 'Private Dining'],
  minGuests = 1,
  onSubmitReservation,
  submitLabel = 'Send request',
}) {
  const [reservation, setReservation] = useState(() =>
    createEmptyReservation(defaultGuests, defaultDiningType),
  )
  const [confirmedReservation, setConfirmedReservation] = useState(null)

  function updateField(event) {
    setReservation((currentReservation) => ({
      ...currentReservation,
      [event.target.name]: event.target.value,
    }))
  }

  function submitReservation(event) {
    event.preventDefault()

    if (onSubmitReservation) {
      onSubmitReservation(reservation)
      setReservation(createEmptyReservation(defaultGuests, defaultDiningType))
      return
    }

    setConfirmedReservation(reservation)
    setReservation(createEmptyReservation(defaultGuests, defaultDiningType))
  }

  if (confirmedReservation) {
    return (
      <div className="reservation-confirmation">
        <p className="section-label">Request received</p>
        <h3>{confirmationTitle}</h3>
        <p>
          LeZafran will contact you shortly about{' '}
          {confirmedReservation.diningType.toLowerCase()} for{' '}
          {confirmedReservation.guests} guests.
        </p>
        <button type="button" onClick={() => setConfirmedReservation(null)}>
          Make another request
        </button>
      </div>
    )
  }

  return (
    <form className="reservation-form" onSubmit={submitReservation}>
      <div className="form-grid">
        <label>
          <span>Name *</span>
          <input
            name="name"
            onChange={updateField}
            placeholder="Your name"
            type="text"
            value={reservation.name}
          />
        </label>

        <label>
          <span>Phone *</span>
          <input
            name="phone"
            onChange={updateField}
            placeholder="+92 300 0000000"
            type="tel"
            value={reservation.phone}
          />
        </label>

        <label>
          <span>Email *</span>
          <input
            name="email"
            onChange={updateField}
            placeholder="you@example.com"
            type="email"
            value={reservation.email}
          />
        </label>

        <label>
          <span>Date *</span>
          <input
            name="date"
            onChange={updateField}
            type="date"
            value={reservation.date}
          />
        </label>

        <label>
          <span>Time *</span>
          <input
            name="time"
            onChange={updateField}
            type="time"
            value={reservation.time}
          />
        </label>

        <label>
          <span>Guests *</span>
          <input
            min={minGuests}
            name="guests"
            onChange={updateField}
            type="number"
            value={reservation.guests}
          />
        </label>
      </div>

      <label>
        <span>Dining type</span>
        <select
          name="diningType"
          onChange={updateField}
          value={reservation.diningType}
        >
          {diningOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>

      <label>
        <span>Special requests / Message</span>
        <textarea
          name="requests"
          onChange={updateField}
          placeholder="Tell us about allergies, celebrations, or seating preferences."
          rows="6"
          value={reservation.requests}
        />
      </label>

      <button type="submit">{submitLabel}</button>
    </form>
  )
}

export default ReservationForm
