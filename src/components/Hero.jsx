import { useEffect, useRef } from 'react';

const Hero = () => {
  const imgRef = useRef();

  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e8f5e9 0%, #f9fbe7 55%, #c8e6c9 100%)',
      display: 'flex', alignItems: 'center',
      padding: '120px 5% 80px',
      gap: 60, flexWrap: 'wrap'
    }}>
      {/* Text */}
      <div style={{ flex: 1, minWidth: 300 }}>
        <div style={{
          display: 'inline-block', background: '#c8e6c9', color: '#2e7d32',
          padding: '7px 18px', borderRadius: 30, fontSize: '0.78rem',
          fontWeight: 600, letterSpacing: '1.2px', textTransform: 'uppercase', marginBottom: 22
        }}>🌿 100% Eco-Friendly</div>

        <h1 style={{
          fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 900,
          lineHeight: 1.1, color: '#1b2a1b', marginBottom: 24
        }}>
          The Future of<br/>
          <span style={{ color: '#2e7d32' }}>Sustainable</span><br/>
          Packaging
        </h1>

        <p style={{
          fontSize: '1.1rem', color: '#4a5e4a', lineHeight: 1.85,
          marginBottom: 38, maxWidth: 490
        }}>
          PaperDrop bottles are crafted from recycled paper pulp — plastic-free,
          biodegradable, and beautifully designed for a greener planet.
        </p>

        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <a href="#products" className="btn-primary">🛍️ Shop Now</a>
          <a href="#process" className="btn-outline">Learn More →</a>
        </div>

        {/* Trust badges */}
        <div style={{ display: 'flex', gap: 24, marginTop: 44, flexWrap: 'wrap' }}>
          {[
            { icon: '🌱', text: 'Plant-Based' },
            { icon: '♻️', text: 'Recyclable' },
            { icon: '🌍', text: 'Carbon Neutral' },
          ].map(b => (
            <div key={b.text} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: '1.3rem' }}>{b.icon}</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#4a5e4a' }}>{b.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Image / Visual */}
      <div style={{ flex: 1, minWidth: 280, display: 'flex', justifyContent: 'center' }}>
        <div ref={imgRef} style={{
          width: 380, height: 420,
          background: 'linear-gradient(160deg, #a5d6a7, #66bb6a, #2e7d32)',
          borderRadius: '40% 60% 60% 40% / 40% 40% 60% 60%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '8rem',
          boxShadow: '0 40px 80px rgba(46,125,50,0.25)',
          animation: 'floatHero 4s ease-in-out infinite',
          position: 'relative'
        }}>
          🍶
          {/* Floating badges */}
          <div style={{
            position: 'absolute', top: 30, right: -20,
            background: '#fff', borderRadius: 16, padding: '10px 16px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)', fontSize: '0.82rem',
            fontWeight: 700, color: '#2e7d32', whiteSpace: 'nowrap'
          }}>✅ Zero Plastic</div>
          <div style={{
            position: 'absolute', bottom: 50, left: -30,
            background: '#fff', borderRadius: 16, padding: '10px 16px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)', fontSize: '0.82rem',
            fontWeight: 700, color: '#1b5e20', whiteSpace: 'nowrap'
          }}>🌿 Biodegradable</div>
        </div>
      </div>

      <style>{`
        @keyframes floatHero {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
