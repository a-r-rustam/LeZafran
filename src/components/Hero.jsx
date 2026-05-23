import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="hero-label">Fine dining ordering</p>

        <div className="hero-title-row">
          <h1>LeZafran</h1>
          <span className="hero-shadow-title">Saffron House</span>
        </div>

        <p className="hero-description">
          French-Pakistani plates, polished service, and a curated menu ready for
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
          <strong>Saffron Veloute</strong>
          <span>Wild mushroom, saffron cream, toasted brioche</span>
        </div>

        <div className="hero-course">
          <strong>Masala Lamb Rack</strong>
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
