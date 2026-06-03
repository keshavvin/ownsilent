import { shopCategories } from '../data'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function ShopByCategory() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <SectionHeading
          eyebrow="Browse the Range"
          title="Shop by"
          highlight="Category"
          subtitle="Everything your build needs — sorted by the parts that matter most."
          className="mb-10"
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {shopCategories.map((c, i) => (
            <a
              key={c.name}
              href="#shop"
              data-delay={i * 70}
              className="reveal hover-lift group flex flex-col items-center text-center bg-white rounded-2xl border border-slate-100 shadow-soft hover:shadow-card p-5"
            >
              <span className="grid place-items-center w-16 h-16 rounded-full bg-mist text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors mb-3">
                <Icon name={c.icon} className="w-7 h-7" strokeWidth={1.7} />
              </span>
              <p className="font-bold text-sm leading-tight">{c.name}</p>
              <p className="text-xs text-slate2 mt-1">{c.count} items</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
