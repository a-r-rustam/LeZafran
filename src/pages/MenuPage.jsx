import Cart from '../components/Cart'
import DiningSection from '../components/DiningSection'
import Footer from '../components/Footer'
import MenuSection from '../components/MenuSection'
import './MenuPage.css'

function MenuPage({
  cart,
  diningDetails,
  latestOrder,
  onAddToCart,
  onChangeDining,
  onChangeQuantity,
  onPlaceOrder,
  onRemoveItem,
  onViewOrders,
  totals,
}) {
  return (
    <main className="menu-page">
      <section className="menu-page-hero" id="menu">
        <p className="section-label">LeZafran ordering</p>
        <h1>Menu & reservations</h1>
        <p>
          Explore the full French-Pakistani dining menu, choose a service time,
          and place a frontend-only reservation or order.
        </p>
      </section>

      <MenuSection onAddToCart={onAddToCart} />
      <DiningSection diningDetails={diningDetails} onChange={onChangeDining} />
      <Cart
        cart={cart}
        diningDetails={diningDetails}
        latestOrder={latestOrder}
        onChangeQuantity={onChangeQuantity}
        onPlaceOrder={onPlaceOrder}
        onRemoveItem={onRemoveItem}
        onViewOrders={onViewOrders}
        totals={totals}
      />
      <Footer
        onNavigateMenu={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />
    </main>
  )
}

export default MenuPage
