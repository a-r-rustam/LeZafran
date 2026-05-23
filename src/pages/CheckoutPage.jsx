import { useState } from 'react'
import { paymentMethods } from '../data/paymentMethods'
import './CheckoutPage.css'

const emptyOptionalDetails = {
  name: '',
  phone: '',
  email: '',
  notes: '',
}

const checkoutLabels = {
  reservation: 'Reservation Checkout',
  pickup: 'Pickup Checkout',
  delivery: 'Delivery Checkout',
}

function getAllowedMethods(type) {
  return paymentMethods[type] || paymentMethods.reservation
}

function getInitialOptionalDetails(pendingCheckout) {
  return {
    name: pendingCheckout?.customerDetails?.name || '',
    phone: pendingCheckout?.customerDetails?.phone || '',
    email: pendingCheckout?.customerDetails?.email || '',
    notes: pendingCheckout?.customerDetails?.notes || '',
  }
}

function CheckoutPage({
  confirmation,
  onBack,
  onConfirmCheckout,
  onNavigateHome,
  onNavigateOrders,
  onNavigateReservations,
  pendingCheckout,
}) {
  const allowedMethods = getAllowedMethods(pendingCheckout?.type)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
    allowedMethods[0].id,
  )
  const [optionalDetails, setOptionalDetails] = useState(() =>
    pendingCheckout
      ? getInitialOptionalDetails(pendingCheckout)
      : emptyOptionalDetails,
  )

  function updateOptionalDetail(event) {
    setOptionalDetails((currentDetails) => ({
      ...currentDetails,
      [event.target.name]: event.target.value,
    }))
  }

  function confirmCheckout(event) {
    event.preventDefault()

    if (!pendingCheckout) {
      return
    }

    onConfirmCheckout({
      ...pendingCheckout,
      customerDetails: {
        ...pendingCheckout.customerDetails,
        ...optionalDetails,
      },
      selectedPaymentMethod,
    })
  }

  if (confirmation) {
    const isReservation = confirmation.recordType === 'reservation'

    return (
      <main className="checkout-page">
        <section className="checkout-confirmation-card">
          <p className="section-label">Checkout complete</p>
          <h1>
            {isReservation
              ? 'Your reservation request has been received.'
              : 'Your order has been confirmed.'}
          </h1>
          <p>
            Reference <strong>{confirmation.id}</strong> is now saved in
            LeZafran.
          </p>

          <div className="checkout-confirmation-actions">
            <button type="button" onClick={onNavigateOrders}>
              View My Orders
            </button>
            <button type="button" onClick={onNavigateReservations}>
              View My Reservations
            </button>
            <button type="button" onClick={() => onNavigateHome('home')}>
              Back to Home
            </button>
          </div>
        </section>
      </main>
    )
  }

  if (!pendingCheckout) {
    return (
      <main className="checkout-page">
        <section className="checkout-empty">
          <p className="section-label">Checkout</p>
          <h1>No pending checkout</h1>
          <p>Start an order or reservation to continue.</p>
          <button type="button" onClick={() => onNavigateHome('home')}>
            Back to Home
          </button>
        </section>
      </main>
    )
  }

  const isReservation = pendingCheckout.type === 'reservation'
  const confirmLabel = isReservation ? 'Confirm Reservation' : 'Confirm Order'

  return (
    <main className="checkout-page">
      <section className="checkout-heading">
        <p className="section-label">Secure demo checkout</p>
        <h1>Complete your LeZafran checkout</h1>
        <span>{checkoutLabels[pendingCheckout.type]}</span>
      </section>

      <form className="checkout-grid" onSubmit={confirmCheckout}>
        <section className="checkout-card checkout-summary-card">
          <div className="checkout-card-head">
            <h2>Summary</h2>
            <span>{checkoutLabels[pendingCheckout.type]}</span>
          </div>

          {isReservation ? (
            <div className="checkout-details-list">
              <p>
                <strong>Name</strong>
                <span>
                  {pendingCheckout.reservationDetails?.name ||
                    pendingCheckout.customerDetails?.name ||
                    'Not provided'}
                </span>
              </p>
              <p>
                <strong>Date</strong>
                <span>{pendingCheckout.reservationDetails?.date || 'Flexible'}</span>
              </p>
              <p>
                <strong>Time</strong>
                <span>{pendingCheckout.dining?.time || 'To be confirmed'}</span>
              </p>
              <p>
                <strong>Guests</strong>
                <span>{pendingCheckout.dining?.guests || '1'}</span>
              </p>
              <p>
                <strong>Dining type</strong>
                <span>
                  {pendingCheckout.reservationDetails?.diningType ||
                    'Table Reservation'}
                </span>
              </p>
            </div>
          ) : (
            <div className="checkout-items">
              {pendingCheckout.items.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <span>
                    {item.quantity} x {item.name}
                  </span>
                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                </div>
              ))}
            </div>
          )}

          <div className="checkout-total-list">
            <span>Subtotal</span>
            <strong>${pendingCheckout.totals.subtotal.toFixed(2)}</strong>
            <span>Service fee</span>
            <strong>${pendingCheckout.totals.serviceFee.toFixed(2)}</strong>
            {pendingCheckout.totals.deliveryFee ? (
              <>
                <span>Delivery fee</span>
                <strong>${pendingCheckout.totals.deliveryFee.toFixed(2)}</strong>
              </>
            ) : null}
            <span>Total</span>
            <strong>${pendingCheckout.totals.total.toFixed(2)}</strong>
          </div>
        </section>

        <section className="checkout-card">
          <div className="checkout-card-head">
            <h2>Payment Method</h2>
            <span>Frontend demo only</span>
          </div>

          <div className="payment-methods">
            {allowedMethods.map((method) => (
              <button
                className={
                  method.id === selectedPaymentMethod ? 'is-active' : ''
                }
                key={method.id}
                type="button"
                onClick={() => setSelectedPaymentMethod(method.id)}
              >
                <span>{method.icon}</span>
                {method.label}
              </button>
            ))}
          </div>
        </section>

        <section className="checkout-card checkout-details-card">
          <div className="checkout-card-head">
            <h2>Optional Details</h2>
            <span>No strict validation yet</span>
          </div>

          <div className="checkout-field-grid">
            <label>
              <span>Name</span>
              <input
                name="name"
                onChange={updateOptionalDetail}
                type="text"
                value={optionalDetails.name}
              />
            </label>
            <label>
              <span>Phone</span>
              <input
                name="phone"
                onChange={updateOptionalDetail}
                type="tel"
                value={optionalDetails.phone}
              />
            </label>
            <label>
              <span>Email</span>
              <input
                name="email"
                onChange={updateOptionalDetail}
                type="email"
                value={optionalDetails.email}
              />
            </label>
            <label>
              <span>Notes</span>
              <textarea
                name="notes"
                onChange={updateOptionalDetail}
                rows="4"
                value={optionalDetails.notes}
              />
            </label>
          </div>
        </section>

        <div className="checkout-actions">
          <button type="button" onClick={onBack}>
            Back
          </button>
          <button type="submit">{confirmLabel}</button>
        </div>
      </form>
    </main>
  )
}

export default CheckoutPage
