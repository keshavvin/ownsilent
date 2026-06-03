import { steps } from '../data'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function Process() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <SectionHeading
          eyebrow="Our Process"
          title="How We"
          highlight="Work"
          subtitle="A simple, transparent process from selection to install."
          className="mb-12"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <div key={s.n} data-delay={i * 110} className="reveal hover-lift relative p-7 rounded-2xl bg-white border border-slate-100 shadow-soft hover:shadow-card text-center">
              <span className="absolute top-5 right-5 text-5xl font-extrabold text-slate-100 font-display">{s.n}</span>
              <div className="w-12 h-12 mx-auto rounded-xl bg-brand-50 text-brand-600 grid place-items-center mb-4">
                <Icon name={s.icon} />
              </div>
              <h3 className="font-bold mb-1">{s.title}</h3>
              <p className="text-sm text-slate2">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
