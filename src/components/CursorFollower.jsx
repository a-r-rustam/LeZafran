import { useEffect, useRef } from 'react'
import './CursorFollower.css'

const interactiveSelector =
  'a, button, input, textarea, select, label, [role="button"], .clickable'

function CursorFollower() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches

    if (prefersReducedMotion || isTouchDevice) {
      return undefined
    }

    const cursor = cursorRef.current
    if (!cursor) {
      return undefined
    }

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let hasMoved = false
    let isHoveringInteractive = false
    let animationFrameId = 0

    function updateInteractiveState(eventTarget) {
      const nextIsInteractive = Boolean(
        eventTarget?.closest?.(interactiveSelector),
      )

      if (nextIsInteractive !== isHoveringInteractive) {
        isHoveringInteractive = nextIsInteractive
        cursor.classList.toggle('is-hovering', isHoveringInteractive)
      }
    }

    function handleMouseMove(event) {
      target.x = event.clientX
      target.y = event.clientY

      if (!hasMoved) {
        current.x = target.x
        current.y = target.y
        hasMoved = true
      }

      cursor.classList.add('is-visible')
      updateInteractiveState(event.target)
    }

    function hideCursor() {
      cursor.classList.remove('is-visible', 'is-hovering')
      isHoveringInteractive = false
    }

    function handleMouseOut(event) {
      if (!event.relatedTarget) {
        hideCursor()
      }
    }

    function animateCursor() {
      const lag = 0.13
      const deltaX = target.x - current.x
      const deltaY = target.y - current.y
      const speed = Math.hypot(deltaX, deltaY)
      const angle = Math.atan2(deltaY, deltaX)
      const hoverScale = isHoveringInteractive ? 1.34 : 1
      const stretchX = 1 + Math.min(speed / 190, 0.32)
      const stretchY = 1 - Math.min(speed / 360, 0.13)

      current.x += deltaX * lag
      current.y += deltaY * lag

      cursor.style.transform = `
        translate3d(${current.x}px, ${current.y}px, 0)
        translate(-50%, -50%)
        rotate(${angle}rad)
        scale(${stretchX * hoverScale}, ${stretchY * hoverScale})
      `

      animationFrameId = window.requestAnimationFrame(animateCursor)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseout', handleMouseOut)
    window.addEventListener('blur', hideCursor)
    animationFrameId = window.requestAnimationFrame(animateCursor)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseout', handleMouseOut)
      window.removeEventListener('blur', hideCursor)
      window.cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <div className="cursor-follower" ref={cursorRef} aria-hidden="true" />
}

export default CursorFollower
