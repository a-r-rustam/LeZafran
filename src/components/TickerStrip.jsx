import { tickerItems as phrases } from '../data/tickerItems'
import './TickerStrip.css'

const tickerItems = [...phrases, ...phrases, ...phrases]

function TickerStrip() {
  return (
    <div className="ticker-strip" aria-label="LeZafran highlights">
      <div className="ticker-track">
        {tickerItems.map((phrase, index) => (
          <span key={`${phrase}-${index}`}>
            {phrase}
            <b>*</b>
          </span>
        ))}
      </div>
    </div>
  )
}

export default TickerStrip
