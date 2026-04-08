const CTA = () => (
  <section style={{
    background: 'linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%)',
    textAlign: 'center', padding: '100px 5%', color: '#fff'
  }}>
    <div style={{ maxWidth: 620, margin: '0 auto' }}>
      <div style={{ fontSize: '3rem', marginBottom: 20 }}>🌍</div>
      <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, marginBottom: 18, lineHeight: 1.2 }}>
        Ready to Go<br/>Plastic-Free?
      </h2>
      <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: 38, lineHeight: 1.75 }}>
        Join over 500,000 customers and brands making the switch to sustainable
        paper bottles. Order today and get <strong>free shipping</strong> on your first order!
      </p>
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
        <a href="#products" style={{
          background: '#fff', color: '#2e7d32', padding: '15px 38px',
          borderRadius: 40, fontWeight: 800, fontSize: '1rem',
          textDecoration: 'none', display: 'inline-block',
          boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
          transition: 'all 0.2s'
        }}
        onMouseEnter={e => e.target.style.transform = 'translateY(-3px)'}
        onMouseLeave={e => e.target.style.transform = 'none'}
        >🌿 Order Now — Free Shipping</a>
        <a href="#about" style={{
          border: '2px solid rgba(255,255,255,0.6)', color: '#fff',
          padding: '14px 32px', borderRadius: 40, fontWeight: 700,
          fontSize: '1rem', textDecoration: 'none', display: 'inline-block',
          transition: 'all 0.2s'
        }}
        onMouseEnter={e => { e.target.style.background = 'rgba(255,255,255,0.15)'; }}
        onMouseLeave={e => { e.target.style.background = 'transparent'; }}
        >Learn More</a>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginTop: 50, flexWrap: 'wrap' }}>
        {[
          { icon: '🚚', text: 'Free Shipping' },
          { icon: '↩️', text: '30-Day Returns' },
          { icon: '🔒', text: 'Secure Checkout' },
          { icon: '🌿', text: 'Carbon Neutral' },
        ].map(b => (
          <div key={b.text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '1.3rem' }}>{b.icon}</span>
            <span style={{ fontSize: '0.85rem', opacity: 0.9, fontWeight: 500 }}>{b.text}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CTA;
