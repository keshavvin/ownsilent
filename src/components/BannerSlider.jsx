import { useCallback, useEffect, useRef, useState } from 'react'
import { bannerSlides } from '../data'
import Icon from './Icon'

const AUTOPLAY_MS = 5500

export default function BannerSlider() {
  const slides = bannerSlides
  const count = slides.length
  const [index, setIndex] = useState(0)
  const [hovering, setHovering] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const paused = hovering || userPaused
  const touchX = useRef(null)

  const goTo = useCallback((i) => setIndex((i + count) % count), [count])
  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  // Autoplay (pauses on hover / when tab hidden / reduced motion)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reduce) return
    const id = setInterval(() => setIndex((p) => (p + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, count, index])

  // Keyboard arrows
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }

  // Touch swipe
  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touchX.current == null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (dx > 50) prev()
    else if (dx < -50) next()
    touchX.current = null
  }

  return (
    <section
      className="relative overflow-hidden bg-ink select-none"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={onKeyDown}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Featured collections"
    >
      {/* Track */}
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] h-[78vh] min-h-[540px] sm:min-h-[620px] max-h-[820px]"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s, i) => (
          <div
            key={i}
            className="relative w-full shrink-0 h-full"
            data-active={i === index}
            aria-hidden={i !== index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
          >
            {/* Background image with Ken Burns on active slide */}
            <img
              src={s.img}
              alt={s.eyebrow}
              loading={i === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 w-full h-full object-cover object-center ${i === index ? 'banner-img-active' : ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40 sm:to-ink/20" />

            {/* Content */}
            <div className="relative h-full max-w-7xl mx-auto px-5 sm:px-6 flex flex-col justify-center py-14 sm:py-20">
              <div className="flex flex-col max-w-2xl">
                <span className="banner-anim inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-300 mb-3 sm:mb-4">
                  <span className="w-6 h-px bg-brand-400" /> {s.eyebrow}
                </span>
                <h1 className="banner-anim text-[1.9rem] sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                  {s.title} <span className="gradient-text-anim">{s.highlight}</span>
                </h1>
                <p className="banner-anim mt-3 sm:mt-5 text-white/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl line-clamp-3 sm:line-clamp-none">
                  {s.subtitle}
                </p>

                {/* Feature chips */}
                <ul className="banner-anim mt-4 sm:mt-5 flex flex-wrap gap-2 sm:gap-2.5">
                  {s.features.map((f) => (
                    <li key={f} className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white bg-white/10 border border-white/15 backdrop-blur-sm rounded-full px-3 py-1.5">
                      <Icon name="check" className="w-3.5 h-3.5 text-brand-400" strokeWidth={3} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTAs */}
                <div className="banner-anim mt-5 sm:mt-7 flex flex-wrap gap-3">
                  <a href={s.primary.href} className="btn-sheen group inline-flex items-center gap-2 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition px-5 sm:px-6 py-3 sm:py-3.5 rounded-full shadow-lg">
                    {s.primary.label} <Icon name="arrow" className="w-4 h-4 group-hover:translate-x-0.5 transition" strokeWidth={2} />
                  </a>
                  <a href={s.secondary.href} className="inline-flex items-center gap-2 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 transition px-5 sm:px-6 py-3 sm:py-3.5 rounded-full backdrop-blur-sm">
                    {s.secondary.label}
                  </a>
                </div>

                {/* Trust / footnote */}
                <p className="banner-anim mt-6 hidden sm:flex items-center gap-2 text-xs sm:text-sm text-white/65">
                  <Icon name="shieldCheck" className="w-4 h-4 text-brand-400" strokeWidth={2} />
                  {s.footnote}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Animated progress segments */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-500 ${
              i === index ? 'w-10 bg-white/25' : 'w-2.5 bg-white/40 hover:bg-white/70'
            }`}
          >
            {i === index && (
              <span
                key={index}
                className="absolute inset-y-0 left-0 bg-brand-500 rounded-full"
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

      {/* Play / pause + slide counter */}
      <div className="absolute bottom-5 right-5 sm:right-8 z-10 hidden sm:flex items-center gap-3 text-white/70 text-sm font-medium tabular-nums">
        <button
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
          className="grid place-items-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm text-white transition"
        >
          {userPaused ? (
            <svg className="w-3.5 h-3.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          ) : (
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M7 5h3v14H7zM14 5h3v14h-3z" /></svg>
          )}
        </button>
        <span><span className="text-white font-bold">{String(index + 1).padStart(2, '0')}</span> / {String(count).padStart(2, '0')}</span>
      </div>
    </section>
  )
}
