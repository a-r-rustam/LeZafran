import { useState } from 'react'
import './OrdersPage.css'

const filters = ['All', 'Reservations', 'Orders']

function OrdersPage({ orders, onStartOrder }) {
  const [selectedFilter, setSelectedFilter] = useState('All')

  const visibleOrders = orders.filter((order) => {
    if (selectedFilter === 'Reservations') {
      return order.dining.option === 'Dine-in'
    }

    if (selectedFilter === 'Orders') {
      return order.dining.option !== 'Dine-in'
    }

    return true
  })

  return (
    <main className="orders-page">
      <section className="orders-heading">
        <p className="section-label">Maison Noir account</p>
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
            <article className="order-record" key={order.id}>
              <div className="order-record-head">
                <div>
                  <span>{order.dining.option}</span>
                  <h2>{order.id}</h2>
                </div>

                <strong>${order.totals.total.toFixed(2)}</strong>
              </div>

              <dl>
                <div>
                  <dt>Guest</dt>
                  <dd>{order.customer.name}</dd>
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
    </main>
  )
}

export default OrdersPage
