import { promoBanners } from '../data'
import Icon from './Icon'

export default function PromoBanners() {
  return (
    <section className="py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid md:grid-cols-2 gap-5">
        {promoBanners.map((p, i) => {
          const dark = p.variant === 'dark'
          return (
            <a
              key={p.title}
              href={p.cta.href}
              data-anim={i === 0 ? 'left' : 'right'}
              className={`reveal hover-lift group relative overflow-hidden rounded-[24px] min-h-[200px] flex items-center shadow-card ${
                dark ? 'bg-ink text-white' : 'bg-white border border-slate-100'
              }`}
            >
              {/* image */}
              <img
                src={p.img}
                alt={p.title}
                className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-90 group-hover:scale-105 transition duration-700"
              />
              <div className={`absolute inset-0 ${dark ? 'bg-gradient-to-r from-ink via-ink/90 to-transparent' : 'bg-gradient-to-r from-white via-white/95 to-transparent'}`} />

              {/* copy */}
              <div className="relative p-7 sm:p-9 max-w-[68%]">
                <span className={`inline-block text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-3 ${dark ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700'}`}>
                  {p.tag}
                </span>
                <h3 className={`text-xl sm:text-2xl font-extrabold leading-tight mb-2 ${dark ? 'text-white' : 'text-ink'}`}>{p.title}</h3>
                <p className={`text-sm mb-5 ${dark ? 'text-white/70' : 'text-slate2'}`}>{p.desc}</p>
                <span className={`inline-flex items-center gap-2 text-sm font-semibold ${dark ? 'text-brand-300' : 'text-brand-600'} group-hover:gap-3 transition-all`}>
                  {p.cta.label} <Icon name="arrow" className="w-4 h-4" strokeWidth={2} />
                </span>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
