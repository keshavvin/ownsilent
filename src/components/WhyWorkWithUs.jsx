import { perks } from '../data'
import Icon from './Icon'

export default function WhyWorkWithUs() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid lg:grid-cols-3 gap-6 sm:gap-8">
        <div className="reveal lg:col-span-1 bg-ink text-white rounded-[28px] p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <p className="eyebrow text-xs font-semibold text-brand-300 uppercase mb-3">Global Network</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">Why Work With Us?</h2>
            <p className="text-white/70 text-sm">Join a dynamic team at the forefront of automotive innovation and build a rewarding career.</p>
          </div>
          <a href="#contact" className="mt-8 inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 transition text-sm font-semibold px-6 py-3 rounded-full">
            Contact Our Team <Icon name="arrow" className="w-4 h-4" strokeWidth={2} />
          </a>
        </div>

        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-5">
          {perks.map((p, i) => (
            <div key={p.title} data-delay={i * 100} className="reveal hover-lift p-6 rounded-2xl bg-white border border-slate-100 shadow-soft hover:shadow-card">
              <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 grid place-items-center mb-3">
                <Icon name={p.icon} className="w-5 h-5" />
              </div>
              <h3 className="font-bold mb-1">{p.title}</h3>
              <p className="text-sm text-slate2">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
