import { serviceFeatures } from '../data'
import Icon from './Icon'

export default function ServiceFeatures() {
  return (
    <section className="py-10 sm:py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-4 divide-slate-100 lg:divide-x">
          {serviceFeatures.map((f, i) => (
            <div key={f.title} data-delay={i * 90} className="reveal flex items-center gap-4 lg:px-6 first:pl-0">
              <div className="shrink-0 grid place-items-center w-12 h-12 rounded-xl bg-brand-50 text-brand-600">
                <Icon name={f.icon} className="w-6 h-6" strokeWidth={1.8} />
              </div>
              <div>
                <p className="font-bold text-sm sm:text-[15px] leading-tight">{f.title}</p>
                <p className="text-xs text-slate2 mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
