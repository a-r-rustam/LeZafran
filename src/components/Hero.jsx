import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="hero-label">Fine dining ordering</p>

        <div className="hero-title-row">
          <h1>Maison Noir</h1>
          <span className="hero-shadow-title">Black House</span>
        </div>

        <p className="hero-description">
          Seasonal plates, polished service, and a curated menu ready for
          tonight's table, pickup, or delivery.
        </p>

        <div className="hero-actions">
          <a href="#menu">Explore menu</a>
          <a href="#order-setup">Choose dining</a>
        </div>
      </div>

      <aside className="hero-preview" aria-label="Chef menu preview">
        <div className="hero-preview-head">
          <p>Chef focus</p>
          <span>Tonight</span>
        </div>

        <div className="hero-course">
          <strong>Truffle Veloute</strong>
          <span>Wild mushroom, chive oil, toasted brioche</span>
        </div>

        <div className="hero-course">
          <strong>Rosemary Lamb Rack</strong>
          <span>Black garlic jus, potato pave, baby leek</span>
        </div>

        <div className="hero-note">
          <span>Curated service</span>
          <strong>6 signature courses available</strong>
        </div>
      </aside>
    </section>
  )
}

export default Hero
