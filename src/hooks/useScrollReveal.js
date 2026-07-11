import { useEffect } from 'react'

export default function useScrollReveal(dep) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = document.querySelectorAll('.reveal')

    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    // threshold 0 (not a fraction of element height) so tall elements still
    // reveal the instant any part of them enters the viewport — a fraction-based
    // threshold never fires for sections taller than the viewport when a user
    // lands exactly at the section's top edge (e.g. via a nav anchor link).
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
    // re-run after every page swap so newly-mounted elements get observed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dep])
}
