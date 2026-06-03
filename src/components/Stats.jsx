import { stats } from '../data'
import useCountUp from '../hooks/useCountUp'

function StatItem({ value, suffix, label, index }) {
  const [ref, current] = useCountUp(value)
  const display = value >= 1000 ? `${(current / 1000).toFixed(current >= value ? 0 : 1)}K` : current

  return (
    <div ref={ref} className="reveal text-center" data-anim="scale" data-delay={index * 100}>
      <p className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight">
        {display}
        <span className="text-brand-400">{suffix}</span>
      </p>
      <p className="text-sm text-white/60 mt-1">{label}</p>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="py-14 sm:py-16 bg-ink text-white relative overflow-hidden">
      {/* decorative animated glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-brand-600/20 blur-3xl animate-floaty" />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6">
          {stats.map((s, i) => (
            <StatItem key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
