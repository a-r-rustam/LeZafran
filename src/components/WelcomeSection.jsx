import './WelcomeSection.css'

function WelcomeSection() {
  return (
    <section className="welcome-section" id="restaurant">
      <p className="section-label">Welcome to Maison Noir</p>
      <div className="welcome-grid">
        <h1>French dining with a darker, warmer edge.</h1>
        <p>
          Maison Noir is a refined restaurant concept for composed plates,
          candlelit tables, tasting menus, reservations, and elegant takeaway
          orders. Built as a frontend ordering experience, it keeps the service
          simple while the atmosphere does the talking.
        </p>
      </div>
    </section>
  )
}

export default WelcomeSection
