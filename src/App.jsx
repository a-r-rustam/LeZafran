import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import OrdersPage from './components/OrdersPage'
import Toast from './components/Toast'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import ReservationsPage from './pages/ReservationsPage'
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
    readStoredValue('lezafran-cart', []),
  )
  const [orders, setOrders] = useState(() =>
    readStoredValue('lezafran-orders', []),
  )
  const [diningDetails, setDiningDetails] = useState(initialDiningDetails)
  const [latestOrder, setLatestOrder] = useState(null)
  const [toastMessage, setToastMessage] = useState('')

  const subtotal = cart.reduce(
    (runningTotal, item) => runningTotal + item.price * item.quantity,
    0,
  )
  const serviceFee = subtotal ? Number((subtotal * 0.1).toFixed(2)) : 0
  const total = subtotal + serviceFee

  useEffect(() => {
    localStorage.setItem('lezafran-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('lezafran-orders', JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    if (!toastMessage) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => setToastMessage(''), 2200)

    return () => window.clearTimeout(timeoutId)
  }, [toastMessage])

  function showToast(message) {
    setToastMessage('')
    window.setTimeout(() => setToastMessage(message), 0)
  }

  function scrollToSection(sectionId) {
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }, 0)
  }

  function showHome(sectionId = 'home') {
    setActivePage('home')
    scrollToSection(sectionId)
  }

  function showMenu() {
    setActivePage('menu')
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 0)
  }

  function showOrders() {
    setActivePage('orders')
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 0)
  }

  function showReservationsPage() {
    setActivePage('reservations')
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 0)
  }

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
    showToast(`"${dish.name}" Added to cart`)
  }

  function changeQuantity(dishId, amount) {
    const dish = cart.find((item) => item.id === dishId)

    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === dishId
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )

    if (dish && amount < 0 && dish.quantity === 1) {
      showToast(`"${dish.name}" removed`)
    }
  }

  function removeFromCart(dishId) {
    const dish = cart.find((item) => item.id === dishId)

    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== dishId),
    )

    if (dish) {
      showToast(`"${dish.name}" removed`)
    }
  }

  function placeOrder(customerInfo) {
    const order = {
      id: `LZ-${String(Date.now()).slice(-6)}`,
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

  function cancelOrder(orderId, cancellation) {
    const canceledAt = new Date().toISOString()

    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: 'Canceled',
              cancellation: {
                ...cancellation,
                canceledAt,
              },
            }
          : order,
      ),
    )

    showToast(`"${orderId}" canceled`)
  }

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        orderCount={orders.length}
        onNavigateHome={showHome}
        onNavigateMenu={showMenu}
        onNavigateOrders={showOrders}
        onNavigateReservations={showReservationsPage}
      />
      <Toast message={toastMessage} />

      {activePage === 'orders' ? (
        <OrdersPage
          orders={orders}
          onCancelOrder={cancelOrder}
          onStartOrder={showMenu}
          onViewReservations={showReservationsPage}
        />
      ) : activePage === 'reservations' ? (
        <ReservationsPage
          onNavigateMenu={showMenu}
          onNavigateOrders={showOrders}
          reservations={orders.filter((order) => order.dining.option === 'Dine-in')}
        />
      ) : activePage === 'menu' ? (
        <MenuPage
          cart={cart}
          diningDetails={diningDetails}
          latestOrder={latestOrder}
          onAddToCart={addToCart}
          onChangeDining={setDiningDetails}
          onChangeQuantity={changeQuantity}
          onPlaceOrder={placeOrder}
          onRemoveItem={removeFromCart}
          onViewOrders={showOrders}
          totals={{ subtotal, serviceFee, total }}
        />
      ) : (
        <HomePage
          onNavigateMenu={showMenu}
          onNavigateReservations={showReservationsPage}
        />
      )}
    </div>
  )
}

export default App
