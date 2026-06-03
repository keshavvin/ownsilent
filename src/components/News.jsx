import { featuredNews, newsList } from '../data'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function News() {
  return (
    <section id="news" className="py-12 sm:py-16 bg-mist">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <SectionHeading
            eyebrow="Newsroom"
            title="Latest"
            highlight="News"
            className="!text-left sm:max-w-md"
          />
          <a href="#" className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:gap-3 transition-all reveal">
            All news <Icon name="arrow" className="w-4 h-4" strokeWidth={2} />
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured story */}
          <article className="reveal group relative rounded-[28px] overflow-hidden shadow-card hover-lift min-h-[360px] flex" data-anim="left">
            <img
              src={featuredNews.img}
              alt={featuredNews.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
            <div className="relative mt-auto p-7 sm:p-9 text-white">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wide bg-brand-600 px-3 py-1 rounded-full mb-4">
                {featuredNews.category}
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold leading-tight mb-3">{featuredNews.title}</h3>
              <p className="text-white/75 text-sm max-w-xl mb-4">{featuredNews.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-white/60">
                <span>{featuredNews.date}</span>
                <span className="w-1 h-1 rounded-full bg-white/40" />
                <span>{featuredNews.readTime}</span>
                <span className="ml-auto inline-flex items-center gap-1.5 font-semibold text-white group-hover:gap-2.5 transition-all">
                  Read story <Icon name="arrow" className="w-4 h-4" strokeWidth={2} />
                </span>
              </div>
            </div>
          </article>

          {/* Headline list */}
          <div className="flex flex-col gap-4">
            {newsList.map((n, i) => (
              <article
                key={n.title}
                className="reveal group flex gap-4 items-center bg-white rounded-2xl p-3 sm:p-4 border border-slate-100 shadow-soft hover-lift hover:shadow-card"
                data-anim="right"
                data-delay={i * 90}
              >
                <div className="w-24 h-20 sm:w-28 sm:h-24 shrink-0 rounded-xl overflow-hidden">
                  <img src={n.img} alt={n.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wide text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">{n.category}</span>
                    <span className="text-[11px] text-slate2">{n.date}</span>
                  </div>
                  <h4 className="font-bold text-sm sm:text-[15px] leading-snug group-hover:text-brand-600 transition line-clamp-2">{n.title}</h4>
                  <p className="text-[11px] text-slate2 mt-1.5">{n.readTime} read</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
