import { useState } from 'react'
import { menuItems } from '../data/menuItems'
import DishCard from './DishCard'
import './MenuSection.css'

const courses = [
  'All',
  'Starters',
  'Mains',
  'Desserts',
  'Drinks',
  'Chef Specials',
]

function MenuSection({ onAddToCart }) {
  const [selectedCourse, setSelectedCourse] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const query = searchQuery.trim().toLowerCase()
  const visibleDishes = menuItems.filter((dish) => {
    const matchesCourse =
      selectedCourse === 'All' ||
      (selectedCourse === 'Chef Specials'
        ? dish.chefSpecial
        : dish.category === selectedCourse)
    const matchesSearch =
      dish.name.toLowerCase().includes(query) ||
      dish.description.toLowerCase().includes(query)

    return matchesCourse && matchesSearch
  })

  return (
    <section className="menu-section" id="menu">
      <div className="menu-heading">
        <div>
          <p className="section-label">Curated menu</p>
          <h2>Order by course</h2>
        </div>

        <label className="menu-search">
          <span>Search dishes</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Truffle, lamb, citrus..."
          />
        </label>
      </div>

      <div className="course-filters" aria-label="Course filters">
        {courses.map((course) => (
          <button
            className={course === selectedCourse ? 'is-active' : ''}
            key={course}
            type="button"
            onClick={() => setSelectedCourse(course)}
          >
            {course}
          </button>
        ))}
      </div>

      <div className="menu-results" aria-live="polite">
        <span>{visibleDishes.length} dishes</span>
        <span>{selectedCourse}</span>
      </div>

      {visibleDishes.length > 0 ? (
        <div className="dish-grid">
          {visibleDishes.map((dish) => (
            <DishCard dish={dish} key={dish.id} onAddToCart={onAddToCart} />
          ))}
        </div>
      ) : (
        <p className="menu-empty">No dishes match this search yet.</p>
      )}
    </section>
  )
}

export default MenuSection
