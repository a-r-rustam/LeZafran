import DiscoverMenuSection from '../components/DiscoverMenuSection'
import Footer from '../components/Footer'
import HeroMarquee from '../components/HeroMarquee'
import ReservationsSection from '../components/ReservationsSection'
import WelcomeSection from '../components/WelcomeSection'

function HomePage({ onNavigateMenu, onNavigateReservations }) {
  return (
    <main>
      <HeroMarquee />
      <WelcomeSection />
      <DiscoverMenuSection
        onNavigateMenu={onNavigateMenu}
        onNavigateReservations={() => onNavigateReservations('reservations')}
      />
      <ReservationsSection onNavigateMenu={onNavigateMenu} />
      <Footer onNavigateMenu={onNavigateMenu} />
    </main>
  )
}

export default HomePage
