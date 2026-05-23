import { useEffect, useState } from 'react'
import CursorFollower from './components/CursorFollower'
import Navbar from './components/Navbar'
import OrdersPage from './components/OrdersPage'
import Toast from './components/Toast'
import CheckoutPage from './pages/CheckoutPage'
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
    readStoredValue('lezafran-orders', []).filter(
      (order) => order.dining?.option !== 'Dine-in',
    ),
  )
  const [reservations, setReservations] = useState(() => {
    const savedReservations = readStoredValue('lezafran-reservations', [])
    const savedDineInOrders = readStoredValue('lezafran-orders', []).filter(
      (order) => order.dining?.option === 'Dine-in',
    )
    const combinedReservations = [...savedReservations, ...savedDineInOrders]

    return combinedReservations.filter(
      (reservation, index, allReservations) =>
        allReservations.findIndex((item) => item.id === reservation.id) ===
        index,
    )
  })
  const [pendingCheckout, setPendingCheckout] = useState(() =>
    readStoredValue('lezafran-pending-checkout', null),
  )
  const [diningDetails, setDiningDetails] = useState(initialDiningDetails)
  const [latestOrder, setLatestOrder] = useState(null)
  const [checkoutConfirmation, setCheckoutConfirmation] = useState(null)
  const [toastMessage, setToastMessage] = useState('')

  const subtotal = cart.reduce(
    (runningTotal, item) => runningTotal + item.price * item.quantity,
    0,
  )
  const serviceFee = subtotal ? Number((subtotal * 0.1).toFixed(2)) : 0
  const deliveryFee =
    diningDetails.option === 'Delivery' && subtotal ? 5 : 0
  const total = subtotal + serviceFee + deliveryFee
  const combinedRecords = [...reservations, ...orders].sort(
    (firstRecord, secondRecord) =>
      new Date(secondRecord.createdAt) - new Date(firstRecord.createdAt),
  )

  useEffect(() => {
    localStorage.setItem('lezafran-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('lezafran-orders', JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem('lezafran-reservations', JSON.stringify(reservations))
  }, [reservations])

  useEffect(() => {
    if (pendingCheckout) {
      localStorage.setItem(
        'lezafran-pending-checkout',
        JSON.stringify(pendingCheckout),
      )
    } else {
      localStorage.removeItem('lezafran-pending-checkout')
    }
  }, [pendingCheckout])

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

  function showCheckout() {
    setActivePage('checkout')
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

  function startOrderCheckout(customerInfo) {
    if (cart.length === 0) {
      showToast('Add dishes before checkout')
      return null
    }

    const type =
      diningDetails.option === 'Dine-in'
        ? 'reservation'
        : diningDetails.option.toLowerCase()
    const checkout = {
      id: `LZ-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
      type,
      source: 'menu',
      customerDetails: customerInfo,
      dining: diningDetails,
      reservationDetails:
        type === 'reservation'
          ? {
              name: customerInfo.name,
              phone: customerInfo.phone,
              email: customerInfo.email,
              date: '',
              time: diningDetails.time,
              guests: diningDetails.guests,
              diningType: 'Menu Reservation',
              requests: '',
            }
          : {},
      items: cart,
      totals: {
        subtotal,
        serviceFee,
        deliveryFee,
        total,
      },
    }

    setPendingCheckout(checkout)
    setCheckoutConfirmation(null)
    showCheckout()

    return checkout
  }

  function startReservationCheckout(reservationDetails) {
    const checkout = {
      id: `RSV-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
      type: 'reservation',
      source: 'reservation-page',
      customerDetails: {
        name: reservationDetails.name,
        phone: reservationDetails.phone,
        email: reservationDetails.email,
        address: '',
        notes: reservationDetails.requests,
      },
      dining: {
        option: 'Dine-in',
        guests: reservationDetails.guests,
        time: reservationDetails.time || 'To be confirmed',
      },
      reservationDetails,
      items: [],
      totals: {
        subtotal: 0,
        serviceFee: 0,
        deliveryFee: 0,
        total: 0,
      },
    }

    setPendingCheckout(checkout)
    setCheckoutConfirmation(null)
    showCheckout()

    return checkout
  }

  function confirmCheckout(confirmedCheckout) {
    const confirmedAt = new Date().toISOString()
    const recordBase = {
      id: confirmedCheckout.id,
      createdAt: confirmedAt,
      customer: confirmedCheckout.customerDetails,
      dining: confirmedCheckout.dining,
      items: confirmedCheckout.items || [],
      paymentMethod: confirmedCheckout.selectedPaymentMethod,
      status: 'Confirmed',
      totals: confirmedCheckout.totals,
    }

    if (confirmedCheckout.type === 'reservation') {
      const reservation = {
        ...recordBase,
        recordType: 'reservation',
        dining: {
          option: 'Dine-in',
          guests:
            confirmedCheckout.reservationDetails?.guests ||
            confirmedCheckout.dining?.guests ||
            '1',
          time:
            confirmedCheckout.reservationDetails?.time ||
            confirmedCheckout.dining?.time ||
            'To be confirmed',
        },
        reservationDetails: confirmedCheckout.reservationDetails,
      }

      setReservations((currentReservations) => [
        reservation,
        ...currentReservations,
      ])
      setCheckoutConfirmation(reservation)
    } else {
      const order = {
        ...recordBase,
        recordType: 'order',
      }

      setOrders((currentOrders) => [order, ...currentOrders])
      setLatestOrder(order)
      setCheckoutConfirmation(order)
    }

    if (confirmedCheckout.source === 'menu') {
      setCart([])
    }

    setPendingCheckout(null)
    showToast(
      confirmedCheckout.type === 'reservation'
        ? 'Reservation confirmed'
        : 'Order confirmed',
    )
  }

  function goBackFromCheckout() {
    if (pendingCheckout?.source === 'reservation-page') {
      showReservationsPage()
      return
    }

    showMenu()
  }

  function cancelOrder(orderId, cancellation) {
    const canceledAt = new Date().toISOString()
    const updateRecords = (currentRecords) =>
      currentRecords.map((order) =>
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
      )

    setOrders(updateRecords)
    setReservations(updateRecords)

    showToast(`"${orderId}" canceled`)
  }

  function clearCanceledOrder(orderId) {
    setOrders((currentOrders) =>
      currentOrders.filter((order) => order.id !== orderId),
    )
    setReservations((currentReservations) =>
      currentReservations.filter((reservation) => reservation.id !== orderId),
    )

    showToast(`"${orderId}" cleared`)
  }

  return (
    <div className="app-shell">
      <CursorFollower />
      <Navbar
        activePage={activePage}
        orderCount={combinedRecords.length}
        onNavigateHome={showHome}
        onNavigateMenu={showMenu}
        onNavigateOrders={showOrders}
        onNavigateReservations={showReservationsPage}
      />
      <Toast message={toastMessage} />

      {activePage === 'orders' ? (
        <OrdersPage
          orders={combinedRecords}
          onCancelOrder={cancelOrder}
          onClearCanceledOrder={clearCanceledOrder}
          onStartOrder={showMenu}
          onViewReservations={showReservationsPage}
        />
      ) : activePage === 'reservations' ? (
        <ReservationsPage
          onNavigateMenu={showMenu}
          onNavigateOrders={showOrders}
          onClearCanceledReservation={clearCanceledOrder}
          onStartReservationCheckout={startReservationCheckout}
          reservations={reservations}
        />
      ) : activePage === 'checkout' ? (
        <CheckoutPage
          confirmation={checkoutConfirmation}
          onBack={goBackFromCheckout}
          onConfirmCheckout={confirmCheckout}
          onNavigateHome={showHome}
          onNavigateOrders={showOrders}
          onNavigateReservations={showReservationsPage}
          pendingCheckout={pendingCheckout}
        />
      ) : activePage === 'menu' ? (
        <MenuPage
          cart={cart}
          diningDetails={diningDetails}
          latestOrder={latestOrder}
          onAddToCart={addToCart}
          onChangeDining={setDiningDetails}
          onChangeQuantity={changeQuantity}
          onPlaceOrder={startOrderCheckout}
          onRemoveItem={removeFromCart}
          onViewOrders={showOrders}
          totals={{ subtotal, serviceFee, deliveryFee, total }}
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
