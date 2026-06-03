import { useEffect } from 'react'

// Accessible video lightbox. Works with a direct .mp4 src or a YouTube/Vimeo embed URL.
export default function VideoModal({ open, onClose, src, poster, title }) {
  // Close on Escape + lock body scroll while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null

  const isEmbed = /youtube|youtu\.be|vimeo|player\./.test(src)

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center p-4 sm:p-6 bg-ink/80 backdrop-blur-sm"
      style={{ animation: 'fadeIn .25s ease' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Video player'}
    >
      <div
        className="relative w-full max-w-4xl"
        style={{ animation: 'popIn .35s cubic-bezier(0.16,1,0.3,1)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* close button */}
        <button
          onClick={onClose}
          aria-label="Close video"
          className="absolute -top-11 right-0 sm:-right-2 inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm font-medium transition"
        >
          Close
          <span className="grid place-items-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </span>
        </button>

        <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-black">
          {isEmbed ? (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`${src}${src.includes('?') ? '&' : '?'}autoplay=1`}
              title={title || 'Video'}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video className="absolute inset-0 w-full h-full" src={src} poster={poster} controls autoPlay playsInline>
              Your browser does not support the video tag.
            </video>
          )}
        </div>
      </div>
    </div>
  )
}
