import './DiningSection.css'

const diningOptions = [
  {
    id: 'Dine-in',
    times: ['6:30 PM', '7:30 PM', '8:30 PM'],
    title: 'Table service',
    detail: 'Reserve a table and let the kitchen pace each course.',
  },
  {
    id: 'Pickup',
    times: ['5:45 PM', '6:45 PM', '7:45 PM'],
    title: 'Curated pickup',
    detail: 'Collect your order hot from the Maison Noir counter.',
  },
  {
    id: 'Delivery',
    times: ['6:00 PM', '7:00 PM', '8:00 PM'],
    title: 'Delivered dinner',
    detail: 'Choose a delivery window before checkout details are added.',
  },
]

function DiningSection({ diningDetails, onChange }) {
  const selectedOption =
    diningOptions.find((option) => option.id === diningDetails.option) ||
    diningOptions[0]

  function chooseOption(option) {
    onChange({
      ...diningDetails,
      option: option.id,
      time: option.times[0],
    })
  }

  return (
    <section className="dining-section" id="order-setup">
      <div className="dining-copy">
        <p className="section-label">Order setup</p>
        <h2>Choose the service</h2>
        <p>
          Start with how the meal should arrive. Checkout details and your cart
          will build on this choice.
        </p>
      </div>

      <div className="dining-grid">
        <div className="dining-controls">
          <div className="dining-options" aria-label="Dining options">
            {diningOptions.map((option) => (
              <button
                className={option.id === selectedOption.id ? 'is-active' : ''}
                key={option.id}
                type="button"
                onClick={() => chooseOption(option)}
              >
                {option.id}
              </button>
            ))}
          </div>

          <div className="dining-fields">
            <label className="dining-field">
              <span>Guests</span>
              <input
                type="number"
                min="1"
                max="10"
                value={diningDetails.guests}
                onChange={(event) =>
                  onChange({ ...diningDetails, guests: event.target.value })
                }
              />
            </label>

            <label className="dining-field">
              <span>Service time</span>
              <select
                value={diningDetails.time}
                onChange={(event) =>
                  onChange({ ...diningDetails, time: event.target.value })
                }
              >
                {selectedOption.times.map((time) => (
                  <option key={time}>{time}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <aside className="dining-summary">
          <span>{selectedOption.id}</span>
          <h3>{selectedOption.title}</h3>
          <p>{selectedOption.detail}</p>
          <strong>
            {diningDetails.guests || '1'} guests at {diningDetails.time}
          </strong>
        </aside>
      </div>
    </section>
  )
}

export default DiningSection
