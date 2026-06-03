import { useCallback, useEffect, useRef, useState } from 'react'
import { heroSlides } from '../data'
import Icon from './Icon'

const AUTOPLAY_MS = 6000

export default function Hero() {
  const slides = heroSlides
  const count = slides.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
  const active = slides[index]

  const goTo = useCallback((i) => setIndex((i + count) % count), [count])
  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reduce) return
    const id = setInterval(() => setIndex((p) => (p + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, count, index])

  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touchX.current == null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (dx > 50) prev()
    else if (dx < -50) next()
    touchX.current = null
  }

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-mist to-mist" />
      <div className="absolute -top-24 -right-24 -z-10 w-[480px] h-[480px] rounded-full bg-brand-100/60 blur-3xl" />
      <div className="absolute top-40 -left-32 -z-10 w-[420px] h-[420px] rounded-full bg-brand-50 blur-3xl" />

      {/* Heading */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-12 sm:pt-16 pb-8 sm:pb-10 text-center">
        <p className="eyebrow text-xs font-semibold text-brand-600 uppercase mb-3">Featured Categories</p>
        <h1 className="text-[1.7rem] leading-tight sm:text-4xl md:text-5xl font-extrabold tracking-tight">
          Engineered for those who<br className="hidden md:block" /> demand <span className="gradient-text-anim">absolute precision</span>
        </h1>
      </div>

      {/* Carousel */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pb-14 sm:pb-20">
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          aria-roledescription="carousel"
          aria-label="Featured product categories"
        >
          <div className="relative bg-white rounded-[28px] shadow-card border border-slate-100 overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Image side — all images stacked, active one crossfades in */}
              <div className="relative h-60 sm:h-80 md:h-[480px] overflow-hidden bg-ink">
                {slides.map((s, i) => (
                  <img
                    key={i}
                    src={s.img}
                    alt={s.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                      i === index ? 'opacity-100 hero-img-active' : 'opacity-0'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent md:bg-gradient-to-r" />
                <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-white bg-white/15 glass px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-400" /> {active.badge.toUpperCase()}
                </span>
              </div>

              {/* Content side — remounts per slide to replay the staggered entrance */}
              <div key={index} data-active="true" className="p-6 sm:p-8 md:p-12 flex flex-col justify-center md:min-h-[480px]">
                <span className="banner-anim inline-flex w-max items-center gap-1.5 text-[11px] font-bold tracking-wide text-brand-700 bg-brand-50 px-3 py-1.5 rounded-full mb-4">
                  <Icon name="box" className="w-3.5 h-3.5" strokeWidth={2} /> {active.badge.toUpperCase()}
                </span>
                <h2 className="banner-anim text-2xl sm:text-3xl md:text-[2.1rem] font-extrabold tracking-tight leading-tight mb-2">
                  {active.title}
                </h2>
                <p className="banner-anim text-slate2 text-sm sm:text-base mb-6 max-w-md">{active.subtitle}</p>

                <ul className="banner-anim grid sm:grid-cols-2 gap-x-6 gap-y-4 mb-7">
                  {active.features.map((f) => (
                    <li key={f.label} className="flex gap-2.5">
                      <span className="mt-0.5 shrink-0 grid place-items-center w-5 h-5 rounded-md bg-brand-50 text-brand-600">
                        <Icon name="check" className="w-3 h-3" strokeWidth={3} />
                      </span>
                      <p className="text-[13px] leading-snug">
                        <span className="font-semibold text-ink">{f.label}</span>
                        <span className="text-slate2"> – {f.desc}</span>
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="banner-anim">
                  <a
                    href={active.cta.href}
                    className="btn-sheen group inline-flex items-center gap-2 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition px-6 py-3 rounded-full shadow-soft"
                  >
                    {active.cta.label}
                    <Icon name="arrow" className="w-4 h-4 group-hover:translate-x-0.5 transition" strokeWidth={2} />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Dots with autoplay progress */}
        <div className="flex items-center justify-center gap-2.5 mt-7">
          {slides.map((s, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Show ${s.title}`}
              className={`relative h-2 rounded-full overflow-hidden transition-all duration-500 ${
                i === index ? 'w-9 bg-slate-200' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            >
              {i === index && (
                <span
                  key={index}
                  className="absolute inset-y-0 left-0 bg-brand-600 rounded-full"
                  style={{
                    animationName: 'slideProgress',
                    animationDuration: `${AUTOPLAY_MS}ms`,
                    animationTimingFunction: 'linear',
                    animationFillMode: 'forwards',
                    animationPlayState: paused ? 'paused' : 'running',
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
