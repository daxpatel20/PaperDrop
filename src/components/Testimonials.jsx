import { useState } from 'react';

const reviews = [
  { name: 'Sarah M.', role: 'CEO, GreenLeaf Drinks', initials: 'SM', stars: 5, text: '"Switched our entire product line to PaperDrop and our customers absolutely love it. The bottles look premium and align perfectly with our sustainability mission."' },
  { name: 'James K.', role: 'Verified Customer', initials: 'JK', stars: 5, text: '"I was skeptical about paper bottles holding liquid, but these are incredible. Sturdy, leak-proof, and I feel great about reducing my plastic footprint every day."' },
  { name: 'Aisha R.', role: 'Founder, PureFlow', initials: 'AR', stars: 5, text: '"PaperDrop helped us cut plastic packaging by 100%. The custom branding option is outstanding — our bottles look like works of art."' },
  { name: 'Marco L.', role: 'Product Manager, AquaVita', initials: 'ML', stars: 5, text: '"The quality is unmatched for the price. We trialed 12 eco-bottle suppliers and PaperDrop blew everyone else out of the water. Pun intended!"' },
  { name: 'Emily T.', role: 'Eco Blogger', initials: 'ET', stars: 5, text: '"Finally a sustainable bottle that doesn\'t feel like a compromise. My readers have been asking where to buy them since I featured PaperDrop in my review."' },
  { name: 'Chen W.', role: 'Restaurant Owner', initials: 'CW', stars: 4, text: '"We use the JuiceBox 330ml for our kids menu — parents love that we use plastic-free packaging. Great feedback and zero complaints about leaks or quality."' },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="section" id="reviews" style={{ background: '#fff' }}>
      <div className="container">
        <span className="section-tag">Reviews</span>
        <h2 className="section-title">Loved by Thousands</h2>
        <p className="section-sub">From individual eco-warriors to Fortune 500 brands — everyone loves PaperDrop.</p>

        {/* Rating summary */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 20,
          background: '#f1f8e9', borderRadius: 16, padding: '20px 28px',
          marginBottom: 40, flexWrap: 'wrap'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3.5rem', fontWeight: 900, color: '#2e7d32', lineHeight: 1 }}>4.9</div>
            <div style={{ color: '#f9a825', fontSize: '1.3rem' }}>★★★★★</div>
            <div style={{ fontSize: '0.78rem', color: '#666', marginTop: 4 }}>5,200+ Reviews</div>
          </div>
          <div style={{ flex: 1, minWidth: 200 }}>
            {[5,4,3,2,1].map(star => (
              <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <span style={{ fontSize: '0.8rem', minWidth: 14, color: '#444' }}>{star}</span>
                <span style={{ color: '#f9a825', fontSize: '0.8rem' }}>★</span>
                <div style={{ flex: 1, height: 8, background: '#ddd', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', background: '#66bb6a', borderRadius: 4,
                    width: star === 5 ? '88%' : star === 4 ? '9%' : '3%',
                    transition: 'width 0.6s'
                  }} />
                </div>
                <span style={{ fontSize: '0.75rem', color: '#888', minWidth: 30 }}>
                  {star === 5 ? '88%' : star === 4 ? '9%' : star === 3 ? '2%' : '1%'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: 22 }}>
          {reviews.map((r, i) => (
            <div key={i} style={{
              background: '#fafff7', border: '2px solid #e8f5e9',
              borderLeft: '5px solid #66bb6a',
              borderRadius: 18, padding: '24px 22px',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(46,125,50,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ color: '#f9a825', fontSize: '1rem', marginBottom: 12 }}>
                {'★'.repeat(r.stars)}
              </div>
              <p style={{ fontSize: '0.92rem', color: '#3e5e3e', lineHeight: 1.78, fontStyle: 'italic', marginBottom: 18 }}>
                {r.text}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 42, height: 42, borderRadius: '50%',
                  background: '#2e7d32', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, fontSize: '0.88rem'
                }}>{r.initials}</div>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.93rem' }}>{r.name}</strong>
                  <span style={{ fontSize: '0.78rem', color: '#6a8a6a' }}>{r.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
