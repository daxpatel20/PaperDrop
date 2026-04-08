const Footer = () => (
  <footer style={{ background: '#0a1a0a', color: '#81c784', padding: '60px 20px 28px' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      
      {/* Top Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px,1fr))',
        gap: 32,
        marginBottom: 50
      }}>
        
        {/* Logo Section */}
        <div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#a5d6a7', marginBottom: 14 }}>
            Paper<span style={{ color: '#66bb6a' }}>Drop</span>
          </div>

          <p style={{ fontSize: '0.86rem', color: '#4e7a4e', lineHeight: 1.7, marginBottom: 20 }}>
            Making the world greener, one bottle at a time. 100% eco-friendly, 100% beautiful.
          </p>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {['🐦', '📘', '📸', '▶️'].map((icon, i) => (
              <div key={i} style={{
                width: 36, height: 36,
                background: '#1a3a1a',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}>
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* Links */}
        {[
          { title: 'Products', links: ['EcoSlim 500ml', 'AquaPure 750ml', 'JuiceBox 330ml', 'LuxeSip 1L', 'BrewCup 400ml'] },
          { title: 'Company', links: ['About Us', 'Sustainability', 'Blog', 'Careers', 'Press Kit'] },
          { title: 'Support', links: ['Contact Us', 'FAQ', 'Shipping Policy', 'Returns', 'Bulk Orders'] },
        ].map(col => (
          <div key={col.title}>
            <h4 style={{ color: '#c8e6c9', fontWeight: 700, marginBottom: 16, fontSize: '0.95rem' }}>
              {col.title}
            </h4>

            <ul style={{
              listStyle: 'none',
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 8
            }}>
              {col.links.map(link => (
                <li key={link}>
                  <a href="#" style={{
                    color: '#4e7a4e',
                    textDecoration: 'none',
                    fontSize: '0.85rem'
                  }}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Newsletter */}
      <div style={{
        background: '#1a3a1a',
        borderRadius: 16,
        padding: '24px',
        marginBottom: 40,
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }}>
        <div>
          <h4 style={{ color: '#c8e6c9', fontWeight: 700, marginBottom: 6 }}>
            🌿 Join the Green Revolution
          </h4>
          <p style={{ fontSize: '0.85rem', color: '#4e7a4e' }}>
            Get eco tips, new products, and exclusive discounts.
          </p>
        </div>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10
        }}>
          <input
            type="email"
            placeholder="your@email.com"
            style={{
              flex: 1,
              minWidth: 180,
              padding: '11px 16px',
              borderRadius: 30,
              border: '2px solid #2e5e2e',
              background: '#0f2a0f',
              color: '#a5d6a7',
              outline: 'none'
            }}
          />

          <button style={{
            background: '#66bb6a',
            color: '#fff',
            border: 'none',
            padding: '11px 20px',
            borderRadius: 30,
            fontWeight: 700,
            cursor: 'pointer',
            whiteSpace: 'nowrap'
          }}>
            Subscribe
          </button>
        </div>
      </div>

      {/* Bottom */}
      <div style={{
        borderTop: '1px solid #1a3a1a',
        paddingTop: 18,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 8
      }}>
        <span style={{ fontSize: '0.78rem', color: '#2e5e2e' }}>
          © 2026 PaperDrop. All rights reserved.
        </span>

        <span style={{ fontSize: '0.78rem', color: '#2e5e2e' }}>
          Privacy Policy · Terms · Cookies
        </span>
      </div>

    </div>
  </footer>
);

export default Footer;