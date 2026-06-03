import { reels } from '../data'
import Icon from './Icon'

export default function Reels() {
  return (
    <section id="reels" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 reveal">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
            Watch Our <span className="gradient-text">Latest Reels</span>
          </h2>
          <a href="#" className="inline-flex w-max items-center gap-2 text-sm font-semibold text-white bg-ink hover:bg-brand-600 transition px-5 py-2.5 rounded-full">
            Visit Reels <Icon name="arrow" className="w-4 h-4" strokeWidth={2} />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reels.map((r, i) => (
            <a key={i} href="#" data-delay={i * 110} className="reveal hover-lift group relative rounded-2xl overflow-hidden aspect-video bg-ink">
              <img src={r.img} alt="Reel" className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <span className="absolute top-3 left-3 text-[11px] font-semibold text-white bg-white/15 glass px-2.5 py-1 rounded-full">{r.handle}</span>
              <span className="absolute inset-0 grid place-items-center">
                <span className="relative w-14 h-14 rounded-full bg-white/90 grid place-items-center group-hover:scale-110 transition">
                  <span className="absolute inset-0 rounded-full bg-white/40 animate-pulseRing" />
                  <svg className="relative w-5 h-5 text-brand-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
              <span className="absolute bottom-3 left-3 text-white text-sm font-medium">Watch on Instagram</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
