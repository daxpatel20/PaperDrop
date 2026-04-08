import { useState } from 'react';

export const products = [
  { id: 1, emoji: '🧴', name: 'EcoSlim 500ml', category: 'Water', desc: 'Perfect for water & health drinks. Lightweight, slim, and 100% compostable.', price: 2.99, bg: 'linear-gradient(135deg,#c8e6c9,#e8f5e9)', badge: 'Best Seller', rating: 4.9, reviews: 1240 },
  { id: 2, emoji: '🍶', name: 'AquaPure 750ml', category: 'Sports', desc: 'Ideal for sports & outdoor use. Extra-thick walls for added durability.', price: 3.49, bg: 'linear-gradient(135deg,#b3e5fc,#e1f5fe)', badge: 'New', rating: 4.8, reviews: 890 },
  { id: 3, emoji: '🧃', name: 'JuiceBox 330ml', category: 'Kids', desc: 'Compact and cute — great for juices, smoothies, and children\'s drinks.', price: 1.99, bg: 'linear-gradient(135deg,#ffe082,#fff8e1)', badge: 'Popular', rating: 4.7, reviews: 2100 },
  { id: 4, emoji: '🌸', name: 'LuxeSip 1L', category: 'Premium', desc: 'Premium bottle for artisan drinks. Elegant design for upscale brands.', price: 4.99, bg: 'linear-gradient(135deg,#f8bbd0,#fce4ec)', badge: 'Limited', rating: 5.0, reviews: 640 },
  { id: 5, emoji: '☕', name: 'BrewCup 400ml', category: 'Hot', desc: 'Heat-resistant paper bottle for coffee, tea, and warm beverages.', price: 3.29, bg: 'linear-gradient(135deg,#d7ccc8,#efebe9)', badge: null, rating: 4.6, reviews: 410 },
  { id: 6, emoji: '🥤', name: 'SmoothiePro 600ml', category: 'Drinks', desc: 'Wide-mouth design for thick smoothies, protein shakes, and meal replacements.', price: 3.79, bg: 'linear-gradient(135deg,#ce93d8,#f3e5f5)', badge: 'Trending', rating: 4.8, reviews: 780 },
];

const categories = ['All', 'Water', 'Sports', 'Kids', 'Premium', 'Hot', 'Drinks'];

const Products = ({ onAddToCart }) => {
  const [active, setActive] = useState('All');
  const [added, setAdded] = useState({});

  const filtered = active === 'All' ? products : products.filter(p => p.category === active);

  const handleAdd = (product) => {
    onAddToCart(product);
    setAdded(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAdded(prev => ({ ...prev, [product.id]: false })), 1500);
  };

  return (
    <section className="section" id="products" style={{ background: '#f9fbe7' }}>
      <div className="container">
        <span className="section-tag">Our Products</span>
        <h2 className="section-title">Choose Your Bottle</h2>
        <p className="section-sub">From water to juice to wellness beverages — we have the perfect paper bottle for every drink.</p>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 36 }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActive(cat)} style={{
              padding: '8px 22px', borderRadius: 30, fontWeight: 600, fontSize: '0.85rem',
              border: '2px solid', cursor: 'pointer', transition: 'all 0.2s',
              background: active === cat ? '#2e7d32' : 'transparent',
              borderColor: active === cat ? '#2e7d32' : '#a5d6a7',
              color: active === cat ? '#fff' : '#2e7d32',
            }}>{cat}</button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px,1fr))', gap: 26 }}>
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} added={added[p.id]} onAdd={() => handleAdd(p)} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ product, added, onAdd }) => {
  const [hovered, setHovered] = useState(false);
  const { emoji, name, desc, price, bg, badge, rating, reviews } = product;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff', borderRadius: 24, overflow: 'hidden',
        boxShadow: hovered ? '0 24px 60px rgba(46,125,50,0.18)' : '0 4px 24px rgba(0,0,0,0.07)',
        transform: hovered ? 'translateY(-8px)' : 'none',
        transition: 'all 0.3s ease',
        position: 'relative'
      }}
    >
      {badge && (
        <div style={{
          position: 'absolute', top: 14, left: 14, zIndex: 2,
          background: '#2e7d32', color: '#fff', padding: '4px 13px',
          borderRadius: 20, fontSize: '0.72rem', fontWeight: 700
        }}>{badge}</div>
      )}
      <div style={{ height: 190, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5.5rem' }}>
        {emoji}
      </div>
      <div style={{ padding: '20px 22px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{name}</h3>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#2e7d32' }}>${price}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          <span style={{ color: '#f9a825', fontSize: '0.85rem' }}>{'★'.repeat(Math.floor(rating))}</span>
          <span style={{ fontSize: '0.78rem', color: '#888' }}>{rating} ({reviews})</span>
        </div>
        <p style={{ fontSize: '0.87rem', color: '#5a6e5a', lineHeight: 1.65, marginBottom: 18 }}>{desc}</p>
        <button onClick={onAdd} style={{
          width: '100%', background: added ? '#66bb6a' : '#2e7d32',
          color: '#fff', border: 'none', padding: '11px', borderRadius: 30,
          fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
          transition: 'all 0.2s'
        }}>
          {added ? '✅ Added!' : '🛒 Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default Products;
