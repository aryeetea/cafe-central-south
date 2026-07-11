export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
              <path d="M10 2v16M2 10h16" stroke="#E0501C" strokeWidth="1.6" />
            </svg>
            <span className="eyebrow">160 Central Ave · East Newark</span>
          </div>
          <h1>Breakfast from everywhere, <em>all in one place.</em></h1>
          <p className="lede">Omelettes, Portuguese rolls, Brazilian salgados, Peruvian plates, and Salvadoran bread — one all-day menu built by a neighborhood that speaks three languages over the counter.</p>
          <div className="flag-row">
            <span className="origin">🇧🇷 Brazil</span>
            <span className="origin">🇵🇹 Portugal</span>
            <span className="origin">🇪🇨 Ecuador</span>
            <span className="origin">🇸🇻 El Salvador</span>
            <span className="origin">🇬🇹 Guatemala</span>
            <span className="origin">🇵🇪 Peru</span>
          </div>
          <div className="hero-actions">
            <a className="btn-primary" href="#/visit">
              Order pickup
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a className="btn-secondary" href="#/menu">See the menu</a>
          </div>
          <div className="rating-badge">
            <span className="stars">★★★★☆</span>
            <span>4.4 rating — 35 reviews on Google</span>
          </div>
        </div>
        <div className="hero-photo">
          <img
            src="/storefront-retouched.png"
            alt="Café Central & South storefront in East Newark"
            loading="eager"
          />
          <div className="hero-badge">
            <div className="n">4.4★</div>
            <div className="t">35 REVIEWS<br />$10–20 / PERSON</div>
          </div>
        </div>
      </div>
    </section>
  )
}
