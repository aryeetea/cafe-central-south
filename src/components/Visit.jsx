export default function Visit() {
  return (
    <section className="visit" id="visit">
      <div className="wrap">
        <div className="reveal">
          <span className="eyebrow">Visit us</span>
          <h2>Come as you are — bring the dog.</h2>
          <div className="amenity-row">
            <span className="amenity">Outdoor seating</span>
            <span className="amenity">Wi-Fi</span>
            <span className="amenity">Dogs allowed</span>
          </div>
          <div className="info-row">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <div>
              <div className="lbl">Address</div>
              <div className="val">160 Central Ave, East Newark, NJ 07029</div>
            </div>
          </div>
          <div className="info-row">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <div>
              <div className="lbl">Hours today</div>
              <div className="val">Opens 8:30 AM</div>
            </div>
          </div>
          <div className="info-row">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 5c0-1 1-1 1-1h3l2 4-2 1.5c1 2.3 2.7 4 5 5l1.5-2 4 2s0 1-1 1c-6.6 0-12-5.4-12-12z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            <div>
              <div className="lbl">Phone</div>
              <div className="val">(862) 955-3999</div>
            </div>
          </div>
          <div className="visit-actions">
            <a className="btn-primary" href="tel:+18629553999">Call the café</a>
            <a className="btn-secondary" href="https://maps.google.com/?q=160+Central+Ave+East+Newark+NJ+07029" target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
        </div>
        <div className="map-card reveal">
          <svg viewBox="0 0 500 400" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M40 0H0V40" fill="none" stroke="#FBF3E9" strokeWidth="0.7" />
              </pattern>
            </defs>
            <rect width="500" height="400" fill="url(#grid)" />
            <path d="M0 90 H500 M0 220 H500 M120 0 V400 M340 0 V400" stroke="#F0B429" strokeWidth="1.4" opacity="0.5" />
          </svg>
          <div className="map-pin">
            <svg className="pin-icon" viewBox="0 0 24 24" fill="none">
              <path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z" fill="#E0501C" />
              <circle cx="12" cy="10" r="2.6" fill="#FBF3E9" />
            </svg>
            <div className="addr">160 Central Ave<br />East Newark, NJ 07029</div>
          </div>
        </div>
      </div>
    </section>
  )
}
