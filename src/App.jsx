import { useState } from 'react';

const menuCards = {
  cakes: [
    {
      title: 'Birthday Cakes',
      note: 'Classic round buttercream cakes with custom colors, piped finish, and handwritten messages.',
      badge: 'Celebrate',
    },
    {
      title: 'Theme Cakes',
      note: 'Styled for kids, adults, and events with color-led details, florals, and clean finishing touches.',
      badge: 'Styled',
    },
    {
      title: 'Gift Cakes',
      note: 'Neat, travel-friendly designs that look polished and gift-ready without overwork.',
      badge: 'Gift ready',
    },
  ],
  puffpuff: [
    {
      title: 'Classic Puff Puff',
      note: 'Soft and golden pieces perfect for sharing at parties and quick office treats.',
      badge: 'Comfort food',
    },
    {
      title: 'Puff Puff Bundles',
      note: 'Handy party packs with 3–5 pieces and tasty sides for easy sharing.',
      badge: 'Party packs',
    },
    {
      title: 'Savory Treats',
      note: 'Samosas, spring rolls, and sauced chicken paired with puff puff for simple catering.',
      badge: 'Savory mix',
    },
  ],
};

const cakePrices = [
  {
    size: '6 inches',
    tiers: [
      { label: 'One layer', price: 'N16,000' },
      { label: 'Two layer', price: 'N24,500' },
      { label: 'Three layer', price: 'N34,500' },
      { label: 'Four layer', price: 'N42,500' },
    ],
  },
  {
    size: '7 inches',
    tiers: [
      { label: 'One layer', price: 'N18,500' },
      { label: 'Two layer', price: 'N29,500' },
      { label: 'Three layers', price: 'N38,500' },
      { label: 'Four layers', price: 'N48,500' },
    ],
  },
  {
    size: '8 inches',
    tiers: [
      { label: 'One layer', price: 'N24,500' },
      { label: 'Two layer', price: 'N37,500' },
      { label: 'Three layer', price: 'N51,500' },
      { label: 'Four layer', price: 'N66,500' },
    ],
  },
  {
    size: '10 inches',
    tiers: [
      { label: 'One layer', price: 'N35,500' },
      { label: 'Two layer', price: 'N50,500' },
      { label: 'Three layers', price: 'N68,500' },
      { label: 'Four layers', price: 'N82,500' },
    ],
  },
];

const treatsPackages = [
  {
    title: 'Mini Delight',
    items: ['1 Springroll', '1 Samosa', '3 Puffpuff'],
    price: 'N1,250',
  },
  {
    title: 'Mini Delight + Protein',
    items: ['1 Springroll', '1 Samosa', '3 Puffpuff', '1 Beef Kebab'],
    price: 'N1,750',
  },
  {
    title: 'Mano Delight',
    items: ['1 Springroll', '1 Samosa', '3 Puffpuff', '1 Sauced Chicken'],
    price: 'N2,000',
  },
  {
    title: 'Mano Delight Extra',
    items: ['2 Springroll', '1 Samosa', '5 Puffpuff', '1 Sauced Chicken'],
    price: 'N2,550',
  },
  {
    title: 'Maxi Delight Pack',
    items: ['2 Springroll', '2 Samosa', '3 Puffpuff', '1 Hotdog', '1 Sauced Chicken'],
    price: 'N3,550',
  },
];

export default function App() {
  const [activeMenu, setActiveMenu] = useState('cakes');

  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="brand" href="#top">
          <img src="/assets/treathouse-logo.png" alt="TreatHouse logo" />
        </a>
        <nav className="nav-links">
          <a href="#menu">Menu</a>
          <a href="#prices">Cake prices</a>
          <a href="#treats">Treats</a>
        </nav>
        <a className="header-action" href="https://wa.me/+2348022089965">Order now</a>
      </header>

      <main id="top">
        <section className="hero-card">
          <div className="hero-copy">
            <p className="eyebrow">Premium Treats • Made to Impress</p>
            <h1>Fresh, elegant cakes and fluffy puff puff for unforgettable moments.</h1>
            <p className="hero-text">
              Designed with clean finishes, rich flavors, and polished presentation, TreatHouse brings a modern, premium feel to every celebration.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="https://wa.me/+2348022089965">Order on WhatsApp</a>
              <a className="button secondary" href="#menu">View Menu</a>
              <a className="button secondary" href="#prices">Price list</a>
            </div>
          </div>
          <figure className="hero-visual">
            <img src="/assets/birthday-cake.png" alt="TreatHouse cake display" />
          </figure>
        </section>

        <section id="menu" className="menu-panel">
          <div className="panel-intro">
            <p className="eyebrow">Menu Showcase</p>
            <h2>Choose your signature section.</h2>
            <p className="hero-text">Explore our premium cakes or jump into puff puff and treats packages built for sharing.</p>
          </div>

          <div className="menu-switcher">
            <button
              className={activeMenu === 'cakes' ? 'menu-chip active' : 'menu-chip'}
              onClick={() => setActiveMenu('cakes')}
            >
              Cakes
            </button>
            <button
              className={activeMenu === 'puffpuff' ? 'menu-chip active' : 'menu-chip'}
              onClick={() => setActiveMenu('puffpuff')}
            >
              Puff Puff
            </button>
          </div>

          <div className="menu-grid">
            {menuCards[activeMenu].map((item) => (
              <article className="detail-card" key={item.title}>
                <span className="tag">{item.badge}</span>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="prices" className="price-section">
          <div className="section-header">
            <p className="eyebrow">Cake Prices</p>
            <h2>Real pricing from the TreatHouse cake menu.</h2>
            <p className="hero-text">Choose your size and layer count from our freshly made buttercream price list.</p>
          </div>
          <div className="price-grid">
            {cakePrices.map((cake) => (
              <article className="price-card" key={cake.size}>
                <h3>{cake.size}</h3>
                <div className="price-list">
                  {cake.tiers.map((tier) => (
                    <div key={tier.label}>
                      <span>{tier.label}</span>
                      <strong>{tier.price}</strong>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="treats" className="treats-section">
          <div className="section-header">
            <p className="eyebrow">Treats Packages</p>
            <h2>Puff puff and party treats from the menu image.</h2>
            <p className="hero-text">From light mini delights to full maxi packs, these are the packaged treats customers love.</p>
          </div>
          <div className="treats-grid">
            {treatsPackages.map((pack) => (
              <article className="treat-card" key={pack.title}>
                <div className="treat-card-header">
                  <h3>{pack.title}</h3>
                  <strong>{pack.price}</strong>
                </div>
                <ul>
                  {pack.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>TreatHouse custom cakes and puff puff. Freshly made for birthdays, gifting, and celebrations.</p>
        <a href="https://wa.me/+2348022089965">Place an order</a>
      </footer>
    </div>
  );
}
