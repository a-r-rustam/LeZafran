import { useState } from 'react'
import './OrdersPage.css'

const filters = ['All', 'Reservations', 'Orders']
const cancellationReasons = [
  'Change of plans',
  'Selected wrong date or time',
  'Guest count changed',
  'Found another option',
  'Other',
]

function OrdersPage({
  orders,
  onCancelOrder,
  onClearCanceledOrder,
  onStartOrder,
  onViewReservations,
}) {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [cancelingOrder, setCancelingOrder] = useState(null)
  const [cancellationForm, setCancellationForm] = useState({
    reason: cancellationReasons[0],
    note: '',
  })

  const visibleOrders = orders.filter((order) => {
    if (selectedFilter === 'Reservations') {
      return order.dining.option === 'Dine-in'
    }

    if (selectedFilter === 'Orders') {
      return order.dining.option !== 'Dine-in'
    }

    return true
  })

  function openCancellation(order) {
    setCancelingOrder(order)
    setCancellationForm({
      reason: cancellationReasons[0],
      note: '',
    })
  }

  function closeCancellation() {
    setCancelingOrder(null)
  }

  function submitCancellation(event) {
    event.preventDefault()

    if (!cancelingOrder) {
      return
    }

    onCancelOrder(cancelingOrder.id, {
      reason: cancellationForm.reason,
      note: cancellationForm.note.trim(),
      refundAmount: Number((cancelingOrder.totals.total * 0.3).toFixed(2)),
    })
    closeCancellation()
  }

  return (
    <main className="orders-page">
      <section className="orders-heading">
        <p className="section-label">LeZafran account</p>
        <h1>Reservations and orders</h1>

        <div className="orders-filters" aria-label="Order filters">
          {filters.map((filter) => (
            <button
              className={filter === selectedFilter ? 'is-active' : ''}
              key={filter}
              type="button"
              onClick={() => setSelectedFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {visibleOrders.length > 0 ? (
        <section className="orders-list" aria-live="polite">
          {visibleOrders.map((order) => (
            <article
              className={`order-record ${
                order.status === 'Canceled' ? 'is-canceled' : ''
              } ${order.dining.option === 'Dine-in' ? 'is-reservation-record' : ''}`}
              key={order.id}
            >
              <div className="order-record-head">
                <div>
                  <span>{order.dining.option}</span>
                  <h2>
                    {order.dining.option === 'Dine-in' ? (
                      <button
                        className="reservation-card-link"
                        type="button"
                        onClick={onViewReservations}
                      >
                        {order.id}
                      </button>
                    ) : (
                      order.id
                    )}
                  </h2>
                  {order.status === 'Canceled' ? (
                    <p className="order-status">Canceled</p>
                  ) : null}
                </div>

                <strong>${order.totals.total.toFixed(2)}</strong>
              </div>

              <dl>
                <div>
                  <dt>Guest</dt>
                  <dd>
                    {order.dining.option === 'Dine-in' ? (
                      <button
                        className="reservation-card-link reservation-card-link-small"
                        type="button"
                        onClick={onViewReservations}
                      >
                        {order.customer.name}
                      </button>
                    ) : (
                      order.customer.name
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>{order.dining.time}</dd>
                </div>
                <div>
                  <dt>Party</dt>
                  <dd>{order.dining.guests || '1'} guests</dd>
                </div>
                <div>
                  <dt>Placed</dt>
                  <dd>{new Date(order.createdAt).toLocaleDateString()}</dd>
                </div>
              </dl>

              <ul>
                {order.items.map((item) => (
                  <li key={item.id}>
                    <span>
                      {item.quantity} x {item.name}
                    </span>
                    <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                  </li>
                ))}
              </ul>

              {order.status === 'Canceled' ? (
                <>
                  <div className="cancellation-summary">
                    <strong>
                      Refund: ${order.cancellation.refundAmount.toFixed(2)}
                    </strong>
                    <span>Reason: {order.cancellation.reason}</span>
                    {order.cancellation.note ? (
                      <p>{order.cancellation.note}</p>
                    ) : null}
                  </div>

                  <button
                    className="clear-canceled-button"
                    type="button"
                    onClick={() => onClearCanceledOrder(order.id)}
                  >
                    Clear canceled{' '}
                    {order.dining.option === 'Dine-in' ? 'reservation' : 'order'}
                  </button>
                </>
              ) : (
                <button
                  className="cancel-order-button"
                  type="button"
                  onClick={() => openCancellation(order)}
                >
                  Cancel {order.dining.option === 'Dine-in' ? 'reservation' : 'order'}
                </button>
              )}
            </article>
          ))}
        </section>
      ) : (
        <section className="orders-empty">
          <h2>No saved {selectedFilter.toLowerCase()} yet</h2>
          <button type="button" onClick={onStartOrder}>
            Start an order
          </button>
        </section>
      )}

      {cancelingOrder ? (
        <div
          className="cancel-modal-backdrop"
          role="presentation"
          onMouseDown={closeCancellation}
        >
          <section
            aria-labelledby="cancel-title"
            aria-modal="true"
            className="cancel-modal"
            role="dialog"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div>
              <p className="section-label">Cancellation warning</p>
              <h2 id="cancel-title">
                Cancel{' '}
                {cancelingOrder.dining.option === 'Dine-in'
                  ? 'reservation'
                  : 'order'}
                ?
              </h2>
              <p>
                Only 30% of the total cost will be refunded. Estimated refund:{' '}
                <strong>
                  ${(cancelingOrder.totals.total * 0.3).toFixed(2)}
                </strong>{' '}
                from ${cancelingOrder.totals.total.toFixed(2)}.
              </p>
            </div>

            <form className="cancel-form" onSubmit={submitCancellation}>
              <label>
                Reason for cancellation
                <select
                  value={cancellationForm.reason}
                  onChange={(event) =>
                    setCancellationForm((currentForm) => ({
                      ...currentForm,
                      reason: event.target.value,
                    }))
                  }
                >
                  {cancellationReasons.map((reason) => (
                    <option key={reason} value={reason}>
                      {reason}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Anything else? <span>(optional)</span>
                <textarea
                  rows="4"
                  value={cancellationForm.note}
                  placeholder="Tell us anything else we should know."
                  onChange={(event) =>
                    setCancellationForm((currentForm) => ({
                      ...currentForm,
                      note: event.target.value,
                    }))
                  }
                />
              </label>

              <div className="cancel-actions">
                <button type="button" onClick={closeCancellation}>
                  Keep booking
                </button>
                <button type="submit">Confirm cancellation</button>
              </div>
            </form>
          </section>
        </div>
      ) : null}
    </main>
  )
}

export default OrdersPage
