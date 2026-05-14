import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ArrowLeft, Star } from 'lucide-react'
import { giftCards } from '../data/giftCards.js'

export default function BuyCards() {
  const [q, setQ] = useState('')
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    return s ? giftCards.filter(c => c.name.toLowerCase().includes(s)) : giftCards
  }, [q])

  return (
    <section className="section">
      <div className="container-wide">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-2 text-brand-700 font-semibold hover:text-brand-800">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl gradient-text text-center">Buy Gift Cards</h1>
          <div className="hidden sm:block w-20" />
        </div>

        <div className="mt-8 max-w-2xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search for a card (e.g., Amazon, Netflix, Spotify)…"
            className="field-input pl-11 !py-3.5 shadow-soft"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="mt-16 text-center text-ink-500">No cards match "{q}".</div>
        ) : (
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {filtered.map(card => {
              const Icon = card.icon
              return (
                <div key={card.slug} className="card overflow-hidden group hover:-translate-y-1 hover:shadow-premium transition-all duration-300">
                  <div className={`p-5 bg-gradient-to-br ${card.color} text-white`}>
                    <Icon className="h-8 w-8 drop-shadow-sm" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-ink-900">{card.name}</h3>
                    <div className="mt-1.5 flex items-center gap-1 text-xs text-ink-500">
                      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-ink-700">{card.rating}</span>
                      <span>({card.reviews} reviews)</span>
                    </div>
                    <div className="mt-3 text-xs text-ink-500">Starting at</div>
                    <div className="font-display font-extrabold text-2xl text-brand-700">${card.starting}</div>
                    <Link to={`/checkout/${card.slug}`} className="btn-primary w-full mt-4 !py-2.5 text-sm">
                      Buy Now
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
