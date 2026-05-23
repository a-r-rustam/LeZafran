import CartItem from './CartItem'
import CheckoutForm from './CheckoutForm'
import OrderConfirmation from './OrderConfirmation'
import './Cart.css'

function Cart({
  cart,
  diningDetails,
  latestOrder,
  totals,
  onChangeQuantity,
  onPlaceOrder,
  onRemoveItem,
  onViewOrders,
}) {
  return (
    <section className="cart-section" id="cart">
      <div className="cart-heading">
        <p className="section-label">Checkout</p>
        <h2>Build your LeZafran order</h2>
      </div>

      {latestOrder && (
        <OrderConfirmation order={latestOrder} onViewOrders={onViewOrders} />
      )}

      <div className="cart-layout">
        <div className="cart-panel">
          <div className="cart-panel-head">
            <h3>Your cart</h3>
            <span>{cart.length} courses</span>
          </div>

          {cart.length > 0 ? (
            <div className="cart-items">
              {cart.map((item) => (
                <CartItem
                  item={item}
                  key={item.id}
                  onChangeQuantity={onChangeQuantity}
                  onRemoveItem={onRemoveItem}
                />
              ))}
            </div>
          ) : (
            <p className="cart-empty">Select dishes from the menu to begin.</p>
          )}

          <div className="cart-totals">
            <span>Subtotal</span>
            <strong>${totals.subtotal.toFixed(2)}</strong>
            <span>Service fee</span>
            <strong>${totals.serviceFee.toFixed(2)}</strong>
            {totals.deliveryFee ? (
              <>
                <span>Delivery fee</span>
                <strong>${totals.deliveryFee.toFixed(2)}</strong>
              </>
            ) : null}
            <span>Total</span>
            <strong>${totals.total.toFixed(2)}</strong>
          </div>
        </div>

        <CheckoutForm
          diningDetails={diningDetails}
          disabled={cart.length === 0}
          onPlaceOrder={onPlaceOrder}
        />
      </div>
    </section>
  )
}

export default Cart
