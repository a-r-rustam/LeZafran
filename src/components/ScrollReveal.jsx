import { useEffect, useRef, useState } from 'react'
import './ScrollReveal.css'

const revealedSections = new Set()

function ScrollReveal({ children, delay = 0, revealKey }) {
  const revealRef = useRef(null)
  const [isVisible, setIsVisible] = useState(() =>
    revealKey ? revealedSections.has(revealKey) : false,
  )

  useEffect(() => {
    const element = revealRef.current

    if (!element || isVisible) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (revealKey) {
            revealedSections.add(revealKey)
          }

          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      {
        rootMargin: '0px 0px -12% 0px',
        threshold: 0.16,
      },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [isVisible, revealKey])

  return (
    <div
      className={`scroll-reveal ${isVisible ? 'is-visible' : ''}`}
      ref={revealRef}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default ScrollReveal
