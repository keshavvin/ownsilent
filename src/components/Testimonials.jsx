import { useState } from 'react'
import { testimonials } from '../data'

function Stars() {
  return (
    <div className="flex justify-center gap-1 mt-6 text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 1l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8 4.8 17.1l1-5.8L1.5 7.2l5.9-.9z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 text-center">
        <p className="eyebrow text-xs font-semibold text-brand-600 uppercase mb-2 reveal">Testimonials</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-8 sm:mb-10 reveal">
          What Our Customers <span className="gradient-text">Say</span>
        </h2>

        <figure className="reveal max-w-3xl mx-auto bg-mist rounded-[28px] p-7 sm:p-10 md:p-12 border border-slate-100 shadow-soft">
          <div className="text-brand-600 text-5xl font-serif leading-none mb-4">&ldquo;</div>
          <blockquote className="text-lg sm:text-xl md:text-2xl font-display font-semibold leading-relaxed">{t.text}</blockquote>
          <Stars />
          <figcaption className="mt-4 font-bold">
            {t.name}
            <span className="block text-sm font-normal text-slate2">{t.role}</span>
          </figcaption>
        </figure>

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              onClick={() => setActive(i)}
              className={
                i === active
                  ? 'px-4 py-2 rounded-full bg-brand-600 text-white text-sm font-semibold'
                  : 'px-4 py-2 rounded-full bg-mist border border-slate-200 text-sm font-medium text-slate2 hover:text-ink transition'
              }
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
