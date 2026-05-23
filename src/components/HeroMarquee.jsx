import { heroImages } from '../data/heroImages'
import TickerStrip from './TickerStrip'
import './HeroMarquee.css'

const marqueeImages = [...heroImages, ...heroImages]

function HeroMarquee() {
  return (
    <section className="hero-marquee" id="home">
      <div className="hero-wordmark" aria-label="Maison Noir">
        <span>MAISON</span>
        <span>NOIR</span>
      </div>

      <div className="hero-marquee-window" aria-label="Maison Noir image gallery">
        <div className="hero-marquee-track">
          {marqueeImages.map((image, index) => (
            <article
              className={`hero-image-card hero-image-card-${image.size}`}
              key={`${image.id}-${index}`}
            >
              {image.src ? (
                <img src={image.src} alt={image.alt} />
              ) : (
                <div className="hero-image-placeholder">
                  <span>{image.label}</span>
                  <small>/images/hero/hero-{image.id}.jpg</small>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      <TickerStrip />
    </section>
  )
}

export default HeroMarquee
