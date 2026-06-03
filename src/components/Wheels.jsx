import { wheelBenefits } from '../data'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function Wheels() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <SectionHeading eyebrow="Featured Categories" title="Custom Forged Alloy Wheels" className="mb-10" />

        <div className="reveal grid md:grid-cols-2 bg-mist rounded-[28px] overflow-hidden border border-slate-100 shadow-card">
          <div className="relative h-56 sm:h-72 md:h-[440px] overflow-hidden order-1 md:order-none">
            <img
              src="https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=1200&q=80"
              alt="Forged alloy wheel"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-white bg-white/15 glass px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400" /> FORGED & CARBON WHEELS
            </span>
          </div>

          <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">In-House Manufacturing for Ultimate Quality</h3>
            <p className="text-slate2 mb-7">Forged from a single billet for unmatched strength-to-weight, finished to exact OEM fitment.</p>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {wheelBenefits.map((b) => (
                <li key={b.title} className="flex gap-3">
                  <span className="mt-0.5 shrink-0 grid place-items-center w-5 h-5 rounded-full bg-brand-50 text-brand-600">
                    <Icon name="check" className="w-3 h-3" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="font-semibold text-sm">{b.title}</p>
                    <p className="text-xs text-slate2">{b.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition px-6 py-3 rounded-full shadow-soft">
                Configure wheels <Icon name="arrow" className="w-4 h-4" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
