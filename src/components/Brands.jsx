import { brands } from '../data'

export default function Brands() {
  return (
    <section className="py-10 sm:py-12 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <p className="text-center text-xs font-semibold tracking-widest text-slate2 uppercase mb-8">
          Trusted for the world's finest marques
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-5 sm:gap-y-6 text-xl sm:text-2xl font-display font-bold text-slate-400">
          {brands.map((b) => (
            <span key={b} className="hover:text-ink transition cursor-default">{b}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
