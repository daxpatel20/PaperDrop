import { useState } from 'react';

const steps = [
  { num: '01', icon: '📦', title: 'Collect Recycled Paper', desc: 'We source 100% post-consumer recycled paper from certified suppliers worldwide, ensuring traceability at every step.' },
  { num: '02', icon: '🏭', title: 'Pulp & Mould', desc: 'Paper is converted into pulp and precision-moulded into bottle shapes using our patented compression technology.' },
  { num: '03', icon: '🧪', title: 'Apply Bio-Coating', desc: 'A plant-based waterproof coating is applied inside the bottle — no plastic, no toxins, fully compostable.' },
  { num: '04', icon: '🎨', title: 'Custom Branding', desc: 'We print your brand, logo, and design directly onto the bottle using water-based eco inks.' },
  { num: '05', icon: '✅', title: 'Quality Check', desc: 'Every batch undergoes rigorous leak testing, pressure testing, and safety certification before shipping.' },
  { num: '06', icon: '🚚', title: 'Carbon-Neutral Delivery', desc: 'Bottles are packaged in recycled cardboard and delivered via carbon-neutral logistics partners worldwide.' },
];

const StepCard = ({ step }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '34px 30px',
        border: '1px solid rgba(255,255,255,0.07)',
        background: hovered ? 'rgba(46,125,50,0.25)' : 'transparent',
        transition: 'background 0.3s',
        borderRadius: 4,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
        <span style={{ fontSize: '1.8rem' }}>{step.icon}</span>
        <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#66bb6a', letterSpacing: '2px' }}>STEP {step.num}</span>
      </div>
      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#e8f5e9', marginBottom: 10 }}>{step.title}</h3>
      <p style={{ fontSize: '0.88rem', color: '#66bb6a', lineHeight: 1.75 }}>{step.desc}</p>
    </div>
  );
};

const Process = () => (
  <section className="section" id="process" style={{ background: '#1b2a1b' }}>
    <div className="container">
      <span className="section-tag" style={{ background: '#1b5e20', color: '#a5d6a7' }}>How It Works</span>
      <h2 className="section-title" style={{ color: '#fff' }}>From Paper<br/>to Bottle</h2>
      <p className="section-sub" style={{ color: '#81c784' }}>
        Our end-to-end process is clean, transparent, and 100% sustainable from raw material to doorstep delivery.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 2 }}>
        {steps.map((s, i) => <StepCard key={i} step={s} />)}
      </div>
    </div>
  </section>
);

export default Process;
