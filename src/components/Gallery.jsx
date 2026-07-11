export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="wrap">
        <span className="eyebrow">Inside Central & South</span>
        <h2>A peek before you visit</h2>
        <div className="gallery-grid">
          <div className="gallery-item gi-1 reveal">
            <img src="/storefront-retouched.png" alt="Café storefront" loading="lazy" />
          </div>
          <div className="gallery-item gi-2 reveal">
            <img src="https://images.unsplash.com/photo-1745871004799-4ff41b068b24?fm=jpg&q=70&w=700&auto=format&fit=crop" alt="Breakfast plate" loading="lazy" />
          </div>
          <div className="gallery-item gi-3 reveal">
            <img src="https://images.unsplash.com/photo-1640290982696-758e885f1859?fm=jpg&q=70&w=700&auto=format&fit=crop" alt="Steak sandwich" loading="lazy" />
          </div>
          <div className="gallery-item gi-4 reveal">
            <img src="https://images.unsplash.com/photo-1759701787895-d0d63aa2acba?fm=jpg&q=70&w=1200&auto=format&fit=crop" alt="Bakery counter" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}
