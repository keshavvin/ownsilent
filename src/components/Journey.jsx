import { useState } from 'react'
import { demoVideo } from '../data'
import VideoModal from './VideoModal'

const barHeights = ['40%', '65%', '50%', '85%', '70%', '100%']

export default function Journey() {
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid lg:grid-cols-2 gap-12 sm:gap-10 items-center">
        <div className="reveal relative">
          <div className="relative rounded-[28px] overflow-hidden shadow-card group/vid">
            <img
              src={demoVideo.poster}
              alt="Workshop"
              className="w-full h-64 sm:h-80 object-cover transition duration-700 group-hover/vid:scale-105"
            />
            <div className="absolute inset-0 bg-ink/20 group-hover/vid:bg-ink/30 transition" />
            <button
              onClick={() => setVideoOpen(true)}
              className="absolute inset-0 grid place-items-center group"
              aria-label="Play demo video"
            >
              <span className="relative w-16 h-16 rounded-full bg-white/90 glass grid place-items-center shadow-lg group-hover:scale-110 transition">
                <span className="absolute inset-0 rounded-full bg-white/50 animate-pulseRing" />
                <svg className="relative w-6 h-6 text-brand-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
            <span className="absolute bottom-4 left-4 text-white text-sm font-semibold drop-shadow">{demoVideo.title}</span>
          </div>

          <div className="animate-floaty absolute -bottom-5 right-3 sm:right-6 bg-ink text-white rounded-2xl p-4 sm:p-5 shadow-card w-36 sm:w-44">
            <p className="text-3xl font-extrabold font-display">100%</p>
            <p className="text-xs text-white/70 mb-3">Quality guaranteed</p>
            <div className="flex items-end gap-1 h-8">
              {barHeights.map((h, i) => (
                <span key={i} className="w-2 rounded-sm bg-brand-500" style={{ height: h }} />
              ))}
            </div>
          </div>
        </div>

        <div className="reveal">
          <p className="eyebrow text-xs font-semibold text-brand-600 uppercase mb-2">Performance Driven</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
            Driving Your Journey <span className="gradient-text">Forward</span>
          </h2>
          <p className="text-slate2 mb-6">
            At OwnSilent, we don't just sell auto parts — we build relationships based on trust, quality, and an unmatched passion for all things automotive.
          </p>
          <blockquote className="border-l-4 border-brand-600 pl-4 italic text-ink/80 mb-6">
            "Our mission is simple: to provide enthusiasts and drivers with the highest quality parts, paired with expert advice and unwavering support."
          </blockquote>
          <button
            onClick={() => setVideoOpen(true)}
            className="btn-sheen group mb-7 inline-flex items-center gap-3 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition px-5 py-3 rounded-full shadow-soft"
          >
            <span className="grid place-items-center w-7 h-7 rounded-full bg-white/20">
              <svg className="w-3.5 h-3.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            </span>
            Watch the demo
          </button>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { t: 'Quality', d: 'Approved for spec & durability' },
              { t: 'Shipping', d: 'Fast arrival worldwide' },
              { t: 'Support', d: 'Knowledgeable team always on' },
            ].map((c) => (
              <div key={c.t} className="p-4 rounded-xl bg-white border border-slate-100 shadow-soft">
                <p className="font-bold text-sm mb-0.5">{c.t}</p>
                <p className="text-xs text-slate2">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <VideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        src={demoVideo.src}
        poster={demoVideo.poster}
        title={demoVideo.title}
      />
    </section>
  )
}
