import { useEffect, useState } from 'react'
import Icon from './Icon'

// Counts down to ~3 days from first render (kept in state so it's stable).
function getRemaining(target) {
  const diff = Math.max(0, target - Date.now())
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    mins: Math.floor((diff / 60000) % 60),
    secs: Math.floor((diff / 1000) % 60),
  }
}

const pad = (n) => String(n).padStart(2, '0')

export default function SaleCountdown() {
  const [target] = useState(() => Date.now() + 3 * 86400000 + 7 * 3600000 + 42 * 60000)
  const [t, setT] = useState(() => getRemaining(target))

  useEffect(() => {
    const id = setInterval(() => setT(getRemaining(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const units = [
    { label: 'Days', value: t.days },
    { label: 'Hours', value: t.hours },
    { label: 'Mins', value: t.mins },
    { label: 'Secs', value: t.secs },
  ]

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="reveal relative overflow-hidden rounded-[28px] bg-ink text-white shadow-card">
          {/* decorative glows */}
          <div className="pointer-events-none absolute -top-20 -right-10 w-80 h-80 rounded-full bg-brand-600/30 blur-3xl animate-floaty" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 w-72 h-72 rounded-full bg-brand-500/20 blur-3xl" />

          <div className="relative grid lg:grid-cols-2 gap-8 items-center p-8 sm:p-12">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide bg-brand-600 px-3 py-1.5 rounded-full mb-4">
                <Icon name="tag" className="w-3.5 h-3.5" strokeWidth={2} /> Mega Sale
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight mb-3">
                Up to <span className="gradient-text-anim">40% Off</span> Performance Parts
              </h2>
              <p className="text-white/70 max-w-md mb-7">
                Carbon brakes, forged wheels, titanium exhausts & more. Hurry — the biggest sale of the season ends soon.
              </p>
              <a href="#shop" className="btn-sheen group inline-flex items-center gap-2 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition px-6 py-3.5 rounded-full shadow-lg">
                Shop the Sale <Icon name="arrow" className="w-4 h-4 group-hover:translate-x-0.5 transition" strokeWidth={2} />
              </a>
            </div>

            {/* Countdown */}
            <div className="grid grid-cols-4 gap-3 sm:gap-4 lg:justify-self-end">
              {units.map((u) => (
                <div key={u.label} className="text-center">
                  <div className="grid place-items-center aspect-square sm:w-24 sm:h-24 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm">
                    <span className="text-2xl sm:text-4xl font-extrabold font-display tabular-nums">{pad(u.value)}</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-white/60 mt-2 uppercase tracking-wide">{u.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
