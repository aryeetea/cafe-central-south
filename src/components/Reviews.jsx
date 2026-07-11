import { useEffect, useRef, useState } from 'react'

const REVIEWS = [
  { quote: 'A very good, well-priced steak sandwich — reviewers specifically recommend it for a savory breakfast.', who: '— Google reviewer' },
  { quote: 'Bacon, egg and cheese on the lightest, flakiest Portuguese roll, plus Ecuadorian empanadas to go.', who: '— Google reviewer' },
  { quote: 'Excellent service at a good price, praised in English, Spanish, and Portuguese alike.', who: '— Google reviewers' },
  { quote: 'The coxinha is fried to order, not sitting under a heat lamp — you can tell the difference.', who: '— Google reviewer' },
  { quote: "Ordered the iced coffee on a recommendation and it's turned into a weekly habit.", who: '— Google reviewer' },
  { quote: 'Small counter, big menu — they somehow keep the line moving even at 9am on a Saturday.', who: '— Google reviewer' },
  { quote: "Feijoada on a Tuesday isn't something I expected to find two blocks from the PATH station, but here we are.", who: '— Google reviewer' },
]

export default function Reviews() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef(null)

  const goTo = (i) => setIndex((i + REVIEWS.length) % REVIEWS.length)
  const next = () => goTo(index + 1)
  const prev = () => goTo(index - 1)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % REVIEWS.length), 6000)
    return () => clearInterval(t)
  }, [paused])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (delta > 40) prev()
    else if (delta < -40) next()
    touchStartX.current = null
  }

  return (
    <section className="reviews" id="reviews">
      <div className="wrap">
        <div className="reviews-head">
          <div>
            <span className="eyebrow">Word around East Newark</span>
            <h2>What regulars keep saying</h2>
          </div>
          <div className="big-rating">
            <div className="num">4.4</div>
            <div className="stars">★★★★☆</div>
            <div className="count">from 35 Google reviews</div>
          </div>
        </div>

        <div
          className="reviews-carousel reveal"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          tabIndex={0}
        >
          <div className="reviews-viewport">
            <div className="reviews-track" style={{ transform: `translateX(-${index * 100}%)` }}>
              {REVIEWS.map((r, i) => (
                <div className={`review-card${i === index ? ' is-active' : ''}`} key={i} aria-hidden={i !== index}>
                  <div className="review-card-inner">
                    <svg className="quote-mark" width="40" height="32" viewBox="0 0 40 32" fill="none" aria-hidden="true">
                      <path d="M16.6 0C7.2 3 0 10.9 0 20.4 0 26.8 4.9 32 11.3 32c5.7 0 10.1-4.4 10.1-9.9 0-5.2-3.9-9.1-8.9-9.1-.6 0-1.2 0-1.7.2C11.9 8.6 16 4.3 21.4 2.1L16.6 0Zm22 0C29.2 3 22 10.9 22 20.4c0 6.4 4.9 11.6 11.3 11.6 5.7 0 10.1-4.4 10.1-9.9 0-5.2-3.9-9.1-8.9-9.1-.6 0-1.2 0-1.7.2C33.9 8.6 38 4.3 43.4 2.1L38.6 0Z" fill="currentColor" />
                    </svg>
                    <p>{r.quote}</p>
                    <div className="stars-row" aria-hidden="true">★★★★★</div>
                    <div className="who">{r.who}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="reviews-nav">
            <button type="button" className="reviews-arrow" onClick={prev} aria-label="Previous review">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="reviews-dots">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`reviews-dot${i === index ? ' is-active' : ''}`}
                  aria-label={`Go to review ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <button type="button" className="reviews-arrow" onClick={next} aria-label="Next review">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
