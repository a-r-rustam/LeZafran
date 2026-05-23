import './ReservationsSection.css'

function ReservationsSection({ onNavigateMenu }) {
  return (
    <section className="reservations-section" id="reservations">
      <div>
        <p className="section-label">Reservations</p>
        <h2>Tables, tasting menus, and private evenings.</h2>
      </div>

      <div className="reservation-card">
        <p>
          Reserve a LeZafran table or begin a curated order from the dedicated
          menu page. The frontend checkout keeps it simple for this project:
          choose service, add dishes, and confirm your mock order.
        </p>
        <button type="button" onClick={onNavigateMenu}>
          Open the Menu
        </button>
      </div>
    </section>
  )
}

export default ReservationsSection
