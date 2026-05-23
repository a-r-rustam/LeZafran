import logo from '../assets/logo/LeZafranLogo.png'
import { galleryImages } from '../data/galleryImages'
import DraggableMarquee from './DraggableMarquee'
import './DiscoverMenuSection.css'

function DiscoverMenuSection({ onNavigateMenu, onNavigateReservations }) {
  return (
    <section className="discover-menu-section" id="discover-menu">
      <div className="discover-napkin">
        <img src={logo} alt="LeZafran" />
      </div>

      <div className="discover-card">
        <p>French-Pakistani dining</p>
        <h2>Discover Our Menu</h2>
        <div className="discover-actions">
          <button type="button" onClick={onNavigateMenu}>
            View the Menu
          </button>
          <button type="button" onClick={onNavigateReservations}>
            Book a Table
          </button>
        </div>
      </div>

      <DraggableMarquee
        ariaLabel="LeZafran menu image gallery"
        images={galleryImages.slice(4)}
        speed="32s"
        variant="menu"
      />
    </section>
  )
}

export default DiscoverMenuSection
