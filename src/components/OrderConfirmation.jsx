import './OrderConfirmation.css'

function OrderConfirmation({ order, onViewOrders }) {
  return (
    <aside className="order-confirmation" aria-live="polite">
      <div>
        <span>Order confirmed</span>
        <strong>{order.id}</strong>
        <p>
          {order.dining.option} is set for {order.dining.time}.
        </p>
      </div>

      <button type="button" onClick={onViewOrders}>
        View my orders
      </button>
    </aside>
  )
}

export default OrderConfirmation
