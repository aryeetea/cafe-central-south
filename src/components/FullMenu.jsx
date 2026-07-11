const CATEGORIES = [
  {
    name: 'Breakfast & Omelettes',
    note: 'served all day',
    items: [
      { nm: 'Central Platter', pr: '$9.99', img: 'https://images.unsplash.com/photo-1745871004799-4ff41b068b24?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Breakfast plate with bacon and eggs' },
      { nm: 'Pão Con Huevo Frito', pr: '$4.50', img: 'https://images.unsplash.com/photo-1543392706-0bc759dfb6bc?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Fried egg and ham sandwich on toast with a side of fries' },
      { nm: 'Omelette Estilo Central', pr: '$10.99', img: 'https://images.unsplash.com/photo-1718396969457-e7d95de78d16?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Loaded omelette plate with toast and salad' },
      { nm: 'Garden Omelette (queijo, bacon e tomate)', pr: '$9.50', img: '/menu/garden-omelette.png', alt: 'Garden omelette with cheese, bacon, and tomato' },
      { nm: 'Two Eggs Any Style', pr: '$7.99', img: 'https://images.unsplash.com/photo-1734770205674-d117e4ba7926?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Two eggs breakfast plate with toast and potatoes' },
      { nm: 'Omelette De Camarão', pr: '$10.99', img: 'https://images.unsplash.com/photo-1572453412812-bc246f2a1944?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Shrimp omelette on a plate' },
      { nm: 'Feijoada', origin: '🇧🇷 BR', pr: '$13.00', img: 'https://images.unsplash.com/photo-1765751077345-4dbeb15244c4?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Brazilian feijoada bowl' },
    ],
  },
  {
    name: 'Sandwiches',
    note: '$10–20',
    items: [
      { nm: 'Steak Sandwich', pr: '$13.99', img: 'https://images.unsplash.com/photo-1640290982696-758e885f1859?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Steak sandwich with pickles' },
      { nm: 'Bacon, Egg & Cheese', pr: '$13.99', img: '/menu/bacon-egg-cheese-portuguese-roll.png', alt: 'Bacon egg and cheese on a Portuguese roll' },
      { nm: 'Sandwich Picanha', origin: '🇧🇷 BR', pr: '$14.99', img: '/menu/sandwich-picanha.png', alt: 'Brazilian picanha steak sandwich' },
      { nm: 'Cheese Steak Sandwich', pr: '$14.99', img: 'https://images.unsplash.com/photo-1600555379885-08a02224726d?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Cheese steak sandwich' },
      { nm: 'Crispy Chicken Sandwich', pr: '$12.99', img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Crispy chicken sandwich' },
      { nm: 'Misto Quente', pr: '$6.99', img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Misto quente grilled ham and cheese sandwich' },
      { nm: 'Sandwiche De Atun', pr: '$12.99', img: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Tuna sandwich on bread' },
    ],
  },
  {
    name: 'Salgados — Brazilian Snacks',
    note: '🇧🇷 all under $4',
    items: [
      { nm: 'Coxinha', pr: '$3.75', img: '/menu/coxinha.png', alt: 'Golden Brazilian coxinha croquette' },
      { nm: 'Pão De Queijo', pr: '$2.00', img: '/menu/pao-de-queijo.png', alt: 'Fresh baked pão de queijo cheese breads' },
      { nm: 'Pastel Carne', origin: '🇪🇨 EC', pr: '$3.50', img: '/menu/pastel-carne.png', alt: 'Golden Brazilian pastel filled with beef' },
      { nm: 'Pastel Queijo', pr: '$3.50', img: 'https://images.unsplash.com/photo-1621441525400-73b8b9689b02?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Cheese pastel pastry' },
      { nm: 'Kibe', pr: '$3.75', img: 'https://plus.unsplash.com/premium_photo-1667546202642-e3c506786caa?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Kibe croquettes on a plate' },
      { nm: 'Empanada Ecuatoriana', pr: '$3.50', img: '/menu/empanadas-ecuadorian.png', alt: 'Ecuadorian empanadas on a plate' },
      { nm: 'Enroladinho De Presunto E Queijo', pr: '$3.50', img: 'https://images.unsplash.com/photo-1757124034342-3bbd5364a41d?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Ham and cheese roll pastry' },
    ],
  },
  {
    name: 'Coffee & Drinks',
    note: 'small · medium · large',
    items: [
      { nm: 'Iced Coffee', pr: '$5.00–5.50', img: '/menu/iced-coffee.png', alt: 'Iced coffee in a clear cafe cup' },
      { nm: 'Cortado', pr: '$2.90', img: 'https://images.unsplash.com/photo-1747852221932-296571135b7b?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Cortado in a glass cup' },
      { nm: 'Galão (medium)', pr: '$3.75', img: 'https://images.unsplash.com/photo-1563090308-5a7889e40542?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Galão coffee in a tall glass' },
      { nm: 'Cappuccino (medium)', pr: '$4.00', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Cappuccino with foam art' },
      { nm: 'Espresso', pr: '$2.85', img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?fm=jpg&q=68&w=120&auto=format&fit=crop', alt: 'Espresso shot in a small cup' },
    ],
  },
]

export default function FullMenu() {
  return (
    <section className="full-menu" id="full-menu">
      <div className="wrap">
        <div className="full-menu-head reveal">
          <span className="eyebrow">Full price list</span>
          <h2>Everything, in order</h2>
          <p>Every dish and drink we currently have priced out, grouped the way it's grouped on the wall. Ask at the counter about rotating specials — this list covers the standing menu.</p>
        </div>
        <div className="price-list-grid">
          {CATEGORIES.map((cat) => (
            <div className="price-list-cat reveal" key={cat.name}>
              <div className="price-list-head">
                <h3>{cat.name}</h3>
                <span className="count">{cat.note}</span>
              </div>
              <ul className="price-list">
                {cat.items.map((item) => (
                  <li key={item.nm}>
                    <img className="pl-thumb" src={item.img} alt={item.alt} loading="lazy" />
                    <span className="pl-nm">
                      {item.nm}
                      {item.origin && <span className="origin" style={{ marginLeft: '8px' }}>{item.origin}</span>}
                    </span>
                    <span className="pl-dots" aria-hidden="true"></span>
                    <span className="pl-pr">{item.pr}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="full-menu-note reveal">
          <p>Not seeing something you had here before? The full board runs deeper than this list — call the café and we'll tell you what's on today.</p>
          <a className="btn-primary" href="tel:+18629553999">Call the café</a>
        </div>
      </div>
    </section>
  )
}
