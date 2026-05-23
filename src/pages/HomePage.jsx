import ContactSection from '../components/ContactSection'
import DiscoverMenuSection from '../components/DiscoverMenuSection'
import Footer from '../components/Footer'
import HeroMarquee from '../components/HeroMarquee'
import ReviewsSection from '../components/ReviewsSection'
import ScrollReveal from '../components/ScrollReveal'
import WelcomeSection from '../components/WelcomeSection'

function HomePage({ onNavigateMenu, onNavigateReservations }) {
  return (
    <main>
      <HeroMarquee />
      <ScrollReveal revealKey="home-welcome">
        <WelcomeSection />
      </ScrollReveal>
      <ScrollReveal revealKey="home-discover-menu">
        <DiscoverMenuSection
          onNavigateMenu={onNavigateMenu}
          onNavigateReservations={() => onNavigateReservations('reservations')}
        />
      </ScrollReveal>
      <ScrollReveal revealKey="home-reviews">
        <ReviewsSection
          onBookTable={() => onNavigateReservations('reservations')}
        />
      </ScrollReveal>
      <ScrollReveal revealKey="home-contact">
        <ContactSection />
      </ScrollReveal>
      <ScrollReveal revealKey="home-footer">
        <Footer onNavigateMenu={onNavigateMenu} />
      </ScrollReveal>
    </main>
  )
}

export default HomePage
