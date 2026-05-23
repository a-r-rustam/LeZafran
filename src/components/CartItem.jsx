import './CartItem.css'

function CartItem({ item, onChangeQuantity, onRemoveItem }) {
  return (
    <article className="cart-item">
      <img src={item.image} alt="" />

      <div className="cart-item-copy">
        <span>{item.category}</span>
        <h4>{item.name}</h4>
        <strong>${(item.price * item.quantity).toFixed(2)}</strong>
      </div>

      <div className="cart-item-actions">
        <div className="quantity-control" aria-label={`${item.name} quantity`}>
          <button type="button" onClick={() => onChangeQuantity(item.id, -1)}>
            -
          </button>
          <span>{item.quantity}</span>
          <button type="button" onClick={() => onChangeQuantity(item.id, 1)}>
            +
          </button>
        </div>

        <button type="button" onClick={() => onRemoveItem(item.id)}>
          Remove
        </button>
      </div>
    </article>
  )
}

export default CartItem
