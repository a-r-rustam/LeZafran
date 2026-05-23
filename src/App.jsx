import { useEffect, useState } from 'react'
import Cart from './components/Cart'
import DiningSection from './components/DiningSection'
import Footer from './components/Footer'
import HeroMarquee from './components/HeroMarquee'
import MenuSection from './components/MenuSection'
import Navbar from './components/Navbar'
import OrdersPage from './components/OrdersPage'
import WelcomeSection from './components/WelcomeSection'
import './App.css'

const initialDiningDetails = {
  option: 'Dine-in',
  guests: '2',
  time: '6:30 PM',
}

function readStoredValue(key, fallbackValue) {
  const savedValue = localStorage.getItem(key)

  if (!savedValue) {
    return fallbackValue
  }

  try {
    return JSON.parse(savedValue)
  } catch {
    return fallbackValue
  }
}

function App() {
  const [activePage, setActivePage] = useState('home')
  const [cart, setCart] = useState(() =>
    readStoredValue('maison-noir-cart', []),
  )
  const [orders, setOrders] = useState(() =>
    readStoredValue('maison-noir-orders', []),
  )
  const [diningDetails, setDiningDetails] = useState(initialDiningDetails)
  const [latestOrder, setLatestOrder] = useState(null)

  const subtotal = cart.reduce(
    (runningTotal, item) => runningTotal + item.price * item.quantity,
    0,
  )
  const serviceFee = subtotal ? Number((subtotal * 0.1).toFixed(2)) : 0
  const total = subtotal + serviceFee

  useEffect(() => {
    localStorage.setItem('maison-noir-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('maison-noir-orders', JSON.stringify(orders))
  }, [orders])

  function addToCart(dish) {
    setCart((currentCart) => {
      const existingDish = currentCart.find((item) => item.id === dish.id)

      if (existingDish) {
        return currentCart.map((item) =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentCart, { ...dish, quantity: 1 }]
    })
  }

  function changeQuantity(dishId, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === dishId
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  function removeFromCart(dishId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== dishId),
    )
  }

  function placeOrder(customerInfo) {
    const order = {
      id: `MN-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
      customer: customerInfo,
      dining: diningDetails,
      items: cart,
      totals: {
        subtotal,
        serviceFee,
        total,
      },
    }

    setOrders((currentOrders) => [order, ...currentOrders])
    setCart([])
    setLatestOrder(order)

    return order
  }

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        orderCount={orders.length}
        onShowHome={() => setActivePage('home')}
        onShowOrders={() => setActivePage('orders')}
      />

      {activePage === 'orders' ? (
        <OrdersPage orders={orders} onStartOrder={() => setActivePage('home')} />
      ) : (
        <main>
          <HeroMarquee />
          <WelcomeSection />
          <MenuSection onAddToCart={addToCart} />
          <DiningSection
            diningDetails={diningDetails}
            onChange={setDiningDetails}
          />
          <Cart
            cart={cart}
            diningDetails={diningDetails}
            latestOrder={latestOrder}
            totals={{ subtotal, serviceFee, total }}
            onChangeQuantity={changeQuantity}
            onPlaceOrder={placeOrder}
            onRemoveItem={removeFromCart}
            onViewOrders={() => setActivePage('orders')}
          />
          <Footer />
        </main>
      )}
    </div>
  )
}

export default App
