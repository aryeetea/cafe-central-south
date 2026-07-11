export default function Menu() {
  return (
    <section className="menu" id="menu">
      <div className="wrap">
        <div className="menu-head reveal">
          <span className="eyebrow">On the menu</span>
          <h2>A few things worth ordering</h2>
          <p>Here's where regulars actually start. Origin tags mark where a dish comes from — see the full price list further down for everything else.</p>
        </div>

        {/* Breakfast & Omelettes */}
        <div className="menu-cat">
          <div className="menu-cat-head reveal">
            <h3>Breakfast & Omelettes</h3>
            <span className="count">served all day</span>
          </div>
          <div className="dish-grid">
            <div className="dish-card reveal">
              <div className="dish-photo"><img src="https://images.unsplash.com/photo-1745871004799-4ff41b068b24?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Breakfast plate with bacon and eggs" loading="lazy" /></div>
              <div className="dish-body">
                <div className="dish-top"><h4>Central Platter</h4><span className="dish-price">$9.99</span></div>
                <p>The house breakfast — the one most tables order without asking what's in it.</p>
              </div>
            </div>
            <div className="dish-card reveal">
              <div className="dish-photo"><img src="https://images.unsplash.com/photo-1543392706-0bc759dfb6bc?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Fried egg and ham sandwich on toast with a side of fries" loading="lazy" /></div>
              <div className="dish-body">
                <div className="dish-top"><h4>Pão Con Huevo Frito</h4><span className="dish-price">$4.50</span></div>
                <p>Fried egg and ham on grilled bread, served with a full side of fries.</p>
              </div>
            </div>
            <div className="dish-card reveal">
              <div className="dish-photo"><img src="https://images.unsplash.com/photo-1718396969457-e7d95de78d16?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Loaded omelette plate with toast and salad" loading="lazy" /></div>
              <div className="dish-body">
                <div className="dish-top"><h4>Omelette Estilo Central</h4><span className="dish-price">$10.99</span></div>
                <p>The house-style omelette, loaded and built for a full morning.</p>
              </div>
            </div>
          </div>
          <div className="list-grid" style={{ marginTop: '20px' }}>
            <div className="list-card reveal">
              <div className="list-photo"><img src="/menu/garden-omelette.png" alt="Garden omelette with cheese, bacon, and tomato" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Garden Omelette (queijo, bacon e tomate)</span><span className="pr">$9.50</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1734770205674-d117e4ba7926?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Two eggs breakfast plate with toast and potatoes" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Two Eggs Any Style</span><span className="pr">$7.99</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1572453412812-bc246f2a1944?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Shrimp omelette on a plate" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Omelette De Camarão</span><span className="pr">$10.99</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1765751077345-4dbeb15244c4?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Brazilian feijoada bowl" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Feijoada <span className="origin" style={{ marginLeft: '6px' }}>🇧🇷 BR</span></span><span className="pr">$13.00</span></div>
            </div>
          </div>
        </div>

        {/* Sandwiches */}
        <div className="menu-cat">
          <div className="menu-cat-head reveal">
            <h3>Sandwiches</h3>
            <span className="count">$10–20</span>
          </div>
          <div className="dish-grid">
            <div className="dish-card reveal">
              <div className="dish-photo"><img src="https://images.unsplash.com/photo-1640290982696-758e885f1859?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Steak sandwich with pickles" loading="lazy" /></div>
              <div className="dish-body">
                <div className="dish-top"><h4>Steak Sandwich</h4><span className="dish-price">$13.99</span></div>
                <p>The most-praised item on the whole menu — reviewers call it out by name.</p>
              </div>
            </div>
            <div className="dish-card reveal">
              <div className="dish-photo"><img src="/menu/bacon-egg-cheese-portuguese-roll.png" alt="Bacon egg and cheese on a Portuguese roll" loading="lazy" /></div>
              <div className="dish-body">
                <div className="dish-top"><h4>Bacon, Egg & Cheese</h4><span className="dish-price">$13.99</span></div>
                <p>On a fresh Portuguese roll — a Jeff-approved, flaky-bread favorite.</p>
              </div>
            </div>
            <div className="dish-card reveal">
              <div className="dish-photo"><img src="/menu/sandwich-picanha.png" alt="Brazilian picanha steak sandwich" loading="lazy" /></div>
              <div className="dish-body">
                <div className="dish-top"><h4>Sandwich Picanha</h4><span className="dish-price">$14.99</span></div>
                <p>Brazilian-style picanha steak sandwich <span className="origin">🇧🇷 BR</span></p>
              </div>
            </div>
          </div>
          <div className="list-grid" style={{ marginTop: '20px' }}>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1600555379885-08a02224726d?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Cheese steak sandwich" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Cheese Steak Sandwich</span><span className="pr">$14.99</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1606755962773-d324e0a13086?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Crispy chicken sandwich" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Crispy Chicken Sandwich</span><span className="pr">$12.99</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1528735602780-2552fd46c7af?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Misto quente grilled ham and cheese sandwich" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Misto Quente</span><span className="pr">$6.99</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1528736235302-52922df5c122?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Tuna sandwich on bread" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Sandwiche De Atun</span><span className="pr">$12.99</span></div>
            </div>
          </div>
        </div>

        {/* Salgados */}
        <div className="menu-cat">
          <div className="menu-cat-head reveal">
            <h3>Salgados — Brazilian Snacks</h3>
            <span className="count">🇧🇷 all under $4</span>
          </div>
          <div className="dish-grid">
            <div className="dish-card reveal">
              <div className="dish-photo"><img src="/menu/coxinha.png" alt="Golden Brazilian coxinha croquette" loading="lazy" /></div>
              <div className="dish-body">
                <div className="dish-top"><h4>Coxinha</h4><span className="dish-price">$3.75</span></div>
                <p>Shredded chicken, hand-shaped, fried to order.</p>
              </div>
            </div>
            <div className="dish-card reveal">
              <div className="dish-photo"><img src="/menu/pao-de-queijo.png" alt="Fresh baked pão de queijo cheese breads" loading="lazy" /></div>
              <div className="dish-body">
                <div className="dish-top"><h4>Pão De Queijo</h4><span className="dish-price">$2.00</span></div>
                <p>Warm cheese bread — the classic side to any coffee order here.</p>
              </div>
            </div>
            <div className="dish-card reveal">
              <div className="dish-photo"><img src="/menu/pastel-carne.png" alt="Golden Brazilian pastel filled with beef" loading="lazy" /></div>
              <div className="dish-body">
                <div className="dish-top"><h4>Pastel Carne</h4><span className="dish-price">$3.50</span></div>
                <p>The Ecuadorian empanadas get called out by name in reviews too <span className="origin">🇪🇨 EC</span></p>
              </div>
            </div>
          </div>
          <div className="list-grid" style={{ marginTop: '20px' }}>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1621441525400-73b8b9689b02?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Cheese pastel pastry" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Pastel Queijo</span><span className="pr">$3.50</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://plus.unsplash.com/premium_photo-1667546202642-e3c506786caa?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Kibe croquettes on a plate" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Kibe</span><span className="pr">$3.75</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="/menu/empanadas-ecuadorian.png" alt="Ecuadorian empanadas on a plate" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Empanada Ecuatoriana</span><span className="pr">$3.50</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1757124034342-3bbd5364a41d?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Ham and cheese roll pastry" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Enroladinho De Presunto E Queijo</span><span className="pr">$3.50</span></div>
            </div>
          </div>
        </div>

        {/* Coffee & Drinks */}
        <div className="menu-cat">
          <div className="menu-cat-head reveal">
            <h3>Coffee & Drinks</h3>
            <span className="count">small · medium · large</span>
          </div>
          <div className="dish-grid">
            <div className="dish-card reveal">
              <div className="dish-photo"><img src="/menu/iced-coffee.png" alt="Iced coffee in a clear cafe cup" loading="lazy" /></div>
              <div className="dish-body">
                <div className="dish-top"><h4>Iced Coffee</h4><span className="dish-price">$5.00–5.50</span></div>
                <p>"Genuinely the best iced coffee I've ever had," per one regular.</p>
              </div>
            </div>
          </div>
          <div className="list-grid" style={{ marginTop: '20px' }}>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1747852221932-296571135b7b?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Cortado in a glass cup" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Cortado</span><span className="pr">$2.90</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1563090308-5a7889e40542?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Galão coffee in a tall glass" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Galão (medium)</span><span className="pr">$3.75</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Cappuccino with foam art" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Cappuccino (medium)</span><span className="pr">$4.00</span></div>
            </div>
            <div className="list-card reveal">
              <div className="list-photo"><img src="https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?fm=jpg&q=68&w=700&auto=format&fit=crop" alt="Espresso shot in a small cup" loading="lazy" /></div>
              <div className="list-item"><span className="nm">Espresso</span><span className="pr">$2.85</span></div>
            </div>
          </div>
        </div>

        <div className="full-menu-note">
          <p>This is a taste of it — see the full price list, grouped by category, below.</p>
          <a className="btn-primary" href="#full-menu">View full menu</a>
        </div>
      </div>
    </section>
  )
}
