import { useEffect } from 'react'

// Reveals `.reveal` elements as they scroll into view.
// Add data-delay="120" (ms) on an element to stagger its entrance.
export default function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const delay = e.target.getAttribute('data-delay')
            if (delay) e.target.style.transitionDelay = `${delay}ms`
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    const els = document.querySelectorAll('.reveal:not(.in)')
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
