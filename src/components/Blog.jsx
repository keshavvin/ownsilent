import { blogPosts } from '../data'
import Icon from './Icon'

export default function Blog() {
  return (
    <section id="blog" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10 reveal">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
              Latest from Our <span className="gradient-text">Blog</span>
            </h2>
            <p className="text-slate2 mt-2 text-sm sm:text-base">Stay updated with trends, technologies, and stories from the automotive world.</p>
          </div>
          <a href="#" className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:gap-3 transition-all">
            View all blogs <Icon name="arrow" className="w-4 h-4" strokeWidth={2} />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {blogPosts.map((p, i) => (
            <article key={p.title} data-delay={i * 100} className="reveal hover-lift group rounded-2xl overflow-hidden bg-mist border border-slate-100 hover:shadow-card">
              <div className="h-40 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-5">
                <span className="text-[11px] font-bold text-brand-600 uppercase tracking-wide">{p.tag}</span>
                <h3 className="font-bold mt-1.5 mb-3 leading-snug text-[15px] group-hover:text-brand-600 transition">{p.title}</h3>
                <p className="text-xs text-slate2">{p.author} · {p.date}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
