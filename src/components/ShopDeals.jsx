import { useState } from 'react'
import { shopProducts } from '../data'
import Icon from './Icon'

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5 text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i < Math.round(rating) ? 'text-amber-400' : 'text-slate-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 1l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8 4.8 17.1l1-5.8L1.5 7.2l5.9-.9z" />
        </svg>
      ))}
    </div>
  )
}

const badgeColor = {
  SALE: 'bg-brand-600',
  HOT: 'bg-rose-500',
  NEW: 'bg-emerald-500',
}

function ProductCard({ p, index, onAdd }) {
  const [added, setAdded] = useState(false)
  const [wished, setWished] = useState(false)

  const add = () => {
    setAdded(true)
    onAdd()
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article data-delay={(index % 4) * 90} className="reveal hover-lift group rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-soft hover:shadow-card flex flex-col">
      <div className="relative h-44 overflow-hidden bg-mist">
        <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        {p.badge && (
          <span className={`absolute top-3 left-3 text-[10px] font-bold text-white px-2.5 py-1 rounded-full ${badgeColor[p.badge] || 'bg-brand-600'}`}>
            {p.badge}
          </span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); setWished((v) => !v) }}
          aria-label="Add to wishlist"
          className={`absolute top-3 right-3 grid place-items-center w-8 h-8 rounded-full backdrop-blur-sm transition ${
            wished ? 'bg-rose-500 text-white' : 'bg-white/80 text-ink hover:bg-white'
          }`}
        >
          <Icon name="heart" className="w-4 h-4" strokeWidth={2} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-[11px] font-bold uppercase tracking-wide text-brand-600">{p.category}</span>
        <h3 className="font-bold text-sm leading-snug mt-1 mb-2 group-hover:text-brand-600 transition">{p.name}</h3>
        <div className="flex items-center gap-1.5 mb-3">
          <Stars rating={p.rating} />
          <span className="text-xs text-slate2">{p.rating} ({p.reviews})</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="font-extrabold text-ink">{p.price}</span>
            {p.oldPrice && <span className="text-xs text-slate-400 line-through">{p.oldPrice}</span>}
          </div>
          <button
            onClick={add}
            className={`btn-sheen inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full transition ${
              added ? 'bg-emerald-500 text-white' : 'bg-ink text-white hover:bg-brand-600'
            }`}
          >
            {added ? (
              <>
                <Icon name="check" className="w-3.5 h-3.5" strokeWidth={3} /> Added
              </>
            ) : (
              <>
                <Icon name="cart" className="w-3.5 h-3.5" strokeWidth={2} /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}

export default function ShopDeals() {
  const [cart, setCart] = useState(0)

  return (
    <section id="shop" className="py-12 sm:py-16 bg-mist">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10 reveal">
          <div>
            <p className="eyebrow text-xs font-semibold text-brand-600 uppercase mb-2">Featured Products</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
              Best Deals of the <span className="gradient-text">Week</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-sm font-semibold bg-white border border-slate-200 px-4 py-2.5 rounded-full shadow-soft">
              <Icon name="cart" className="w-4 h-4 text-brand-600" strokeWidth={2} />
              Cart
              <span className="grid place-items-center min-w-5 h-5 px-1 rounded-full bg-brand-600 text-white text-xs">{cart}</span>
            </span>
            <a href="#categories" className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:gap-3 transition-all">
              View all <Icon name="arrow" className="w-4 h-4" strokeWidth={2} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {shopProducts.map((p, i) => (
            <ProductCard key={p.name} p={p} index={i} onAdd={() => setCart((c) => c + 1)} />
          ))}
        </div>
      </div>
    </section>
  )
}
