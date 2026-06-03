import { products } from '../data'
import Icon from './Icon'

export default function Products() {
  return (
    <section id="categories" className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-8 sm:mb-10 reveal">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
            Choose From Premium Parts For<br className="hidden sm:block" /> <span className="gradient-text">Your Car</span>
          </h2>
        </div>

        <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 snap-x">
          {products.map((p, i) => (
            <article key={p.title} data-delay={i * 80} className="reveal hover-lift snap-start shrink-0 w-[260px] group rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-soft hover:shadow-card">
              <div className="relative h-44 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-3 left-3 text-[10px] font-bold text-white bg-brand-600 px-2.5 py-1 rounded-full uppercase">{p.brand}</span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-sm leading-snug">{p.title}</h3>
                <div className="mt-3">
                  <span className="text-brand-600 font-bold text-sm">View part →</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-8 reveal">
          <a href="#" className="btn-sheen group inline-flex items-center gap-2 text-sm font-semibold text-white bg-ink hover:bg-brand-600 transition px-7 py-3.5 rounded-full">
            View All Categories <Icon name="arrow" className="w-4 h-4 group-hover:translate-x-0.5 transition" strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  )
}
