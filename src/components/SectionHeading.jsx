// Reusable centered section heading with eyebrow + gradient highlight.
export default function SectionHeading({ eyebrow, title, highlight, subtitle, className = '' }) {
  return (
    <div className={`text-center reveal ${className}`}>
      {eyebrow && <p className="eyebrow text-xs font-semibold text-brand-600 uppercase mb-2">{eyebrow}</p>}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && <p className="text-slate2 mt-3 max-w-xl mx-auto text-sm sm:text-base">{subtitle}</p>}
    </div>
  )
}
