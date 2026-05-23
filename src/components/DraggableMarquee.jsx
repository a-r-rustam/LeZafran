import { useRef, useState } from 'react'
import './DraggableMarquee.css'

function DraggableMarquee({
  ariaLabel,
  images,
  speed = '34s',
  variant = 'hero',
}) {
  const viewportRef = useRef(null)
  const dragState = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
  })
  const [isDragging, setIsDragging] = useState(false)

  const repeatedImages = [...images, ...images]

  function startDrag(event) {
    if (!viewportRef.current) {
      return
    }

    dragState.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: viewportRef.current.scrollLeft,
    }
    setIsDragging(true)
    viewportRef.current.setPointerCapture(event.pointerId)
  }

  function moveDrag(event) {
    if (!dragState.current.active || !viewportRef.current) {
      return
    }

    const distance = event.clientX - dragState.current.startX
    viewportRef.current.scrollLeft = dragState.current.scrollLeft - distance
  }

  function endDrag(event) {
    dragState.current.active = false
    setIsDragging(false)

    if (viewportRef.current?.hasPointerCapture(event.pointerId)) {
      viewportRef.current.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <div
      aria-label={ariaLabel}
      className={`draggable-marquee draggable-marquee-${variant} ${
        isDragging ? 'is-dragging' : ''
      }`}
      onPointerCancel={endDrag}
      onPointerDown={startDrag}
      onPointerLeave={endDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      ref={viewportRef}
    >
      <div className="draggable-marquee-track" style={{ '--marquee-speed': speed }}>
        {repeatedImages.map((image, index) => (
          <article
            className={`marquee-card marquee-card-${image.size || 'standard'}`}
            key={`${image.id}-${index}`}
          >
            {image.src ? (
              <img draggable="false" src={image.src} alt={image.alt} />
            ) : (
              <div className="marquee-placeholder">
                <span>Add image here</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

export default DraggableMarquee
