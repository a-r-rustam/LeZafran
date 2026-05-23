import { galleryImages } from '../data/galleryImages'
import DraggableMarquee from './DraggableMarquee'
import TickerStrip from './TickerStrip'
import './HeroMarquee.css'

function HeroMarquee() {
  return (
    <section className="hero-marquee" id="home">
      <div className="hero-wordmark" aria-label="LeZafran">
        <span>Le</span>
        <span>Zafran</span>
      </div>

      <DraggableMarquee
        ariaLabel="LeZafran restaurant image gallery"
        images={galleryImages}
        speed="36s"
        variant="hero"
      />

      <TickerStrip />
    </section>
  )
}

export default HeroMarquee
