import './DishCard.css'

function DishCard({ dish, onAddToCart }) {
  return (
    <article className={`dish-card dish-card-${dish.tone}`}>
      <div className="dish-visual">
        <img src={dish.image} alt={dish.alt} loading="lazy" />
      </div>

      <div className="dish-card-body">
        <div className="dish-meta">
          <span>{dish.category}</span>
          {dish.chefSpecial && <strong>Chef special</strong>}
        </div>

        <div className="dish-title">
          <h3>{dish.name}</h3>
          <span>${dish.price}</span>
        </div>

        <p>{dish.description}</p>

        <button type="button" onClick={() => onAddToCart(dish)}>
          Add to cart
        </button>
      </div>
    </article>
  )
}

export default DishCard
