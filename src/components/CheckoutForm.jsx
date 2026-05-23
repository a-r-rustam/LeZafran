import { useState } from 'react'
import './CheckoutForm.css'

const emptyCustomer = {
  name: '',
  phone: '',
  email: '',
  address: '',
}

function CheckoutForm({ diningDetails, disabled, onPlaceOrder }) {
  const [customerInfo, setCustomerInfo] = useState(emptyCustomer)

  function updateField(event) {
    setCustomerInfo((currentInfo) => ({
      ...currentInfo,
      [event.target.name]: event.target.value,
    }))
  }

  function submitOrder(event) {
    event.preventDefault()

    if (disabled) {
      return
    }

    onPlaceOrder(customerInfo)
    setCustomerInfo(emptyCustomer)
  }

  return (
    <form className="checkout-form" onSubmit={submitOrder}>
      <div className="checkout-head">
        <p className="section-label">Guest details</p>
        <h3>Place order</h3>
        <span>
          {diningDetails.option}, {diningDetails.guests || '1'} guests,{' '}
          {diningDetails.time}
        </span>
      </div>

      <div className="checkout-fields">
        <label>
          <span>Name</span>
          <input
            disabled={disabled}
            name="name"
            onChange={updateField}
            required
            type="text"
            value={customerInfo.name}
          />
        </label>

        <label>
          <span>Phone</span>
          <input
            disabled={disabled}
            name="phone"
            onChange={updateField}
            required
            type="tel"
            value={customerInfo.phone}
          />
        </label>

        <label>
          <span>Email</span>
          <input
            disabled={disabled}
            name="email"
            onChange={updateField}
            required
            type="email"
            value={customerInfo.email}
          />
        </label>

        {diningDetails.option === 'Delivery' && (
          <label>
            <span>Address</span>
            <input
              disabled={disabled}
              name="address"
              onChange={updateField}
              required
              type="text"
              value={customerInfo.address}
            />
          </label>
        )}
      </div>

      <button disabled={disabled} type="submit">
        Confirm order
      </button>
    </form>
  )
}

export default CheckoutForm
