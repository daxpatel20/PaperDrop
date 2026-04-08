// const feature = [
//   { icon: '♻️', title: '100% Recycled Materials', desc: 'Made from post-consumer recycled paper pulp. Every bottle diverts waste from landfills and gives materials a new life.' },
//   { icon: '💧', title: 'Waterproof Bio-Lining', desc: 'Our proprietary plant-based coating keeps liquids secure without any plastic, toxins, or harmful chemicals.' },
//   { icon: '🌱', title: 'Decomposes in 90 Days', desc: 'Unlike plastic that lasts centuries, PaperDrop bottles break down naturally in under 3 months.' },
//   { icon: '🎨', title: 'Fully Customizable', desc: 'Brand your bottles with custom labels, colours, shapes, and sizes to match any product line.' },
//   { icon: '🏆', title: 'Award-Winning Design', desc: 'Recognized by the Global Packaging Council as the most innovative eco-packaging of 2024.' },
//   { icon: '🌍', title: 'Carbon Neutral Shipping', desc: 'We offset 100% of our shipping emissions through certified reforestation and renewable energy programs.' },
// ];

// const Feature = () => (
//   <section className="section" id="about" style={{ background: '#fff' }}>
//     <div className="container">
//       <span className="section-tag">Why PaperDrop</span>
//       <h2 className="section-title">Designed for the<br/>Planet & People</h2>
//       <p className="section-sub">
//         Every PaperDrop bottle replaces single-use plastic and decomposes within 90 days —
//         without compromising on quality, style, or performance.
//       </p>

//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
//         gap: 24
//       }}>
//         {feature.map((f, i) => (
//           <FeatureCard key={i} {...f} />
//         ))}
//       </div>
//     </div>
//   </section>
// );

// const FeatureCard = ({ icon, title, desc }) => {
//   const [hovered, setHovered] = useState(false);
//   const { useState } = require('react');
//   return (
//     <div
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       style={{
//         background: hovered ? '#f1f8e9' : '#fafff7',
//         border: `2px solid ${hovered ? '#a5d6a7' : '#e8f5e9'}`,
//         borderRadius: 20,
//         padding: '30px 26px',
//         transition: 'all 0.3s ease',
//         transform: hovered ? 'translateY(-8px)' : 'none',
//         boxShadow: hovered ? '0 20px 50px rgba(46,125,50,0.12)' : '0 2px 12px rgba(0,0,0,0.04)',
//         cursor: 'default'
//       }}
//     >
//       <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{icon}</div>
//       <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 10, color: '#1b2a1b' }}>{title}</h3>
//       <p style={{ fontSize: '0.9rem', color: '#5a6e5a', lineHeight: 1.75 }}>{desc}</p>
//     </div>
//   );
// };

// // Fix: use useState correctly inside component
// import { useState } from 'react';
// export default Feature;
