import { useEffect, useState } from 'react'

const LINKS = [
  { route: 'menu', href: '#/menu', label: 'Menu' },
  { route: 'gallery', href: '#/gallery', label: 'Gallery' },
  { route: 'reviews', href: '#/reviews', label: 'Reviews' },
  { route: 'visit', href: '#/visit', label: 'Visit' },
]

export default function Nav({ route }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header>
      <nav>
        <a className="logo" href="#/" onClick={() => setOpen(false)}>
          Café Central & South<span>East Newark, NJ</span>
        </a>
        <div className="nav-links">
          {LINKS.map((l) => (
            <a key={l.route} href={l.href} className={route === l.route ? 'is-active' : ''}>{l.label}</a>
          ))}
        </div>
        <a className="nav-cta" href="#/visit">Order now</a>
        <button
          type="button"
          className={`nav-toggle${open ? ' is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </nav>
      <div
        className={`nav-backdrop${open ? ' is-open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`}>
        {LINKS.map((l) => (
          <a key={l.route} href={l.href} className={route === l.route ? 'is-active' : ''} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
        <a className="nav-cta" href="#/visit" onClick={() => setOpen(false)}>Order now</a>
      </div>
    </header>
  )
}
