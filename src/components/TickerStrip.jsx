import { tickerPhrases } from '../data/heroImages'
import './TickerStrip.css'

const tickerItems = [...tickerPhrases, ...tickerPhrases, ...tickerPhrases]

function TickerStrip() {
  return (
    <div className="ticker-strip" aria-label="Maison Noir highlights">
      <div className="ticker-track">
        {tickerItems.map((phrase, index) => (
          <span key={`${phrase}-${index}`}>
            {phrase}
            <b>•</b>
          </span>
        ))}
      </div>
    </div>
  )
}

export default TickerStrip
