import { useState, useEffect, useRef } from 'react';

const stats = [
  { num: 100, suffix: '%', label: 'Biodegradable' },
  { num: 500, suffix: 'K+', label: 'Bottles Sold' },
  { num: 0, suffix: '', label: 'Plastic Used' },
  { num: 120, suffix: '+', label: 'Countries Served' },
  { num: 90, suffix: 'days', label: 'To Decompose' },
];

const Stats = () => {
  const [counts, setCounts] = useState(stats.map(() => 0));
  const ref = useRef();
  const animated = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true;
        stats.forEach((s, i) => {
          let start = 0;
          const step = Math.ceil(s.num / 40);
          const interval = setInterval(() => {
            start = Math.min(start + step, s.num);
            setCounts(prev => prev.map((v, idx) => idx === i ? start : v));
            if (start >= s.num) clearInterval(interval);
          }, 30);
        });
      }
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{
      background: '#2e7d32',
      display: 'flex', justifyContent: 'center',
      flexWrap: 'wrap', gap: 0,
    }}>
      {stats.map((s, i) => (
        <div key={i} style={{
          textAlign: 'center', color: '#fff',
          padding: '28px 40px',
          borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.15)' : 'none'
        }}>
          <div style={{ fontSize: '2.2rem', fontWeight: 900 }}>
            {counts[i]}{s.suffix}
          </div>
          <div style={{ fontSize: '0.78rem', opacity: 0.8, letterSpacing: '1px', textTransform: 'uppercase', marginTop: 4 }}>
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stats;
