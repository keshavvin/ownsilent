import { services } from '../data'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function Services() {
  return (
    <section id="about" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <SectionHeading
          eyebrow="Our Services"
          title="What We"
          highlight="Do"
          subtitle="We deliver premium automotive solutions with precision engineering and unmatched quality."
          className="mb-12"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <div key={s.title} data-delay={i * 100} className="reveal hover-lift group p-7 rounded-2xl border border-slate-100 hover:border-brand-200 hover:shadow-card bg-mist hover:bg-white">
              <div className="w-12 h-12 rounded-xl bg-brand-600 text-white grid place-items-center mb-5 group-hover:scale-110 transition">
                <Icon name={s.icon} />
              </div>
              <h3 className="font-bold text-lg mb-1.5">{s.title}</h3>
              <p className="text-sm text-slate2">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
