import { useEffect, useState } from 'react'
import reviewBackground from '../assets/dishes/hero-9.webp'
import { reviews } from '../data/reviews'
import './ReviewsSection.css'

function getVisibleCount() {
  if (window.matchMedia('(max-width: 680px)').matches) {
    return 1
  }

  if (window.matchMedia('(max-width: 980px)').matches) {
    return 2
  }

  return 3
}

function ReviewsSection({ onBookTable }) {
  const [visibleCount, setVisibleCount] = useState(getVisibleCount)
  const [page, setPage] = useState(0)

  const pageCount = Math.ceil(reviews.length / visibleCount)
  const startIndex = page * visibleCount
  const visibleReviews = reviews.slice(startIndex, startIndex + visibleCount)

  useEffect(() => {
    function updateVisibleCount() {
      const nextCount = getVisibleCount()
      setVisibleCount(nextCount)
      setPage((currentPage) =>
        Math.min(currentPage, Math.ceil(reviews.length / nextCount) - 1),
      )
    }

    updateVisibleCount()
    window.addEventListener('resize', updateVisibleCount)

    return () => window.removeEventListener('resize', updateVisibleCount)
  }, [])

  function showPrevious() {
    setPage((currentPage) =>
      currentPage === 0 ? pageCount - 1 : currentPage - 1,
    )
  }

  function showNext() {
    setPage((currentPage) =>
      currentPage === pageCount - 1 ? 0 : currentPage + 1,
    )
  }

  return (
    <section
      className="reviews-section"
      id="reviews"
      style={{ '--reviews-bg': `url(${reviewBackground})` }}
    >
      <div className="reviews-overlay">
        <p className="section-label">Guest notes</p>
        <h2>Our Customers Love It</h2>

        <div className="rating-row" aria-label="LeZafran rating summaries">
          <div>
            <strong>TheFork</strong>
            <span>8.9/10 *****</span>
          </div>
          <div>
            <strong>Google</strong>
            <span>4.7/5 *****</span>
          </div>
        </div>

        <div className="reviews-carousel">
          <button
            aria-label="Show previous reviews"
            className="review-arrow review-arrow-left"
            type="button"
            onClick={showPrevious}
          >
            &lt;
          </button>

          <div className="review-cards" aria-live="polite">
            {visibleReviews.map((review) => (
              <article className="review-card" key={review.id}>
                <div className="review-card-head">
                  <div className="review-avatar" aria-hidden="true">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h3>{review.name}</h3>
                    <span>
                      {review.source} - {'*'.repeat(review.rating)}
                    </span>
                  </div>
                </div>
                <p>"{review.text}"</p>
              </article>
            ))}
          </div>

          <button
            aria-label="Show next reviews"
            className="review-arrow review-arrow-right"
            type="button"
            onClick={showNext}
          >
            &gt;
          </button>
        </div>

        <div className="review-dots" aria-label="Review pages">
          {Array.from({ length: pageCount }).map((_, index) => (
            <button
              aria-label={`Show review page ${index + 1}`}
              className={index === page ? 'is-active' : ''}
              key={index}
              type="button"
              onClick={() => setPage(index)}
            />
          ))}
        </div>

        <button
          className="reviews-book-button"
          type="button"
          onClick={onBookTable}
        >
          Book a Table
        </button>
      </div>
    </section>
  )
}

export default ReviewsSection
