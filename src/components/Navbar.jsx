import { useState, useEffect } from 'react';

const Navbar = ({ cartCount, onCartOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, width: '100%', zIndex: 999,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 5%',
        background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.09)' : 'none',
        transition: 'all 0.3s ease'
      }}>

        {/* Logo (UNCHANGED) */}
        <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#2e7d32', letterSpacing: '-1px', cursor: 'pointer' }}>
          Paper<span style={{ color: '#66bb6a' }}>Drop</span>
        </div>

        {/* Desktop Links */}
        <ul className="nav-links-desktop" style={{ display: 'flex', gap: 28, listStyle: 'none' }}>
          {['About', 'Products', 'Process', 'Reviews'].map(link => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} style={{
                textDecoration: 'none',
                color: '#1b2a1b',
                fontWeight: 500,
                fontSize: '0.9rem'
              }}>
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>

          {/* Cart Button (IMPROVED) */}
          <button onClick={onCartOpen} style={{
            background: '#f1f8e9',
            border: 'none',
            borderRadius: '30px',
            padding: '6px 12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.8rem',
            fontWeight: 600,
            color: '#2e7d32'
          }}>
            🛒
            <span style={{
              background: '#2e7d32',
              color: '#fff',
              borderRadius: '50%',
              width: 18,
              height: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.7rem',
              fontWeight: 700
            }}>
              {cartCount}
            </span>
          </button>

          {/* Shop Button (SMALLER) */}
          <a href="#products" style={{
            background: '#2e7d32',
            color: '#fff',
            padding: '6px 14px',
            borderRadius: '20px',
            fontWeight: 600,
            fontSize: '0.8rem',
            textDecoration: 'none'
          }}>
            Shop Now
          </a>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(true)} className="menu-btn" style={{
            display: 'none',
            fontSize: '1.4rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer'
          }}>
            ☰
          </button>
        </div>
      </nav>

      {/* Overlay */}
      {menuOpen && (
        <div onClick={() => setMenuOpen(false)} style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.4)',
          zIndex: 998
        }} />
      )}

      {/* Sidebar */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: menuOpen ? 0 : '-260px',
        width: 260,
        height: '100vh',
        background: '#fff',
        zIndex: 999,
        padding: 24,
        transition: '0.3s ease'
      }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={() => setMenuOpen(false)} style={{
            border: 'none',
            background: '#f1f8e9',
            borderRadius: '50%',
            width: 32,
            height: 32,
            cursor: 'pointer'
          }}>✕</button>
        </div>

        <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {['About', 'Products', 'Process', 'Reviews'].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                textDecoration: 'none',
                color: '#1b2a1b',
                fontWeight: 600,
                fontSize: '1rem'
              }}
            >
              {link}
            </a>
          ))}
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop {
            display: none !important;
          }
          .menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;