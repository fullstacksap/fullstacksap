// ── PatMiki.tsx ─────────────────────────────────────────────────────────────
'use client';
import { useState, useRef, useCallback } from 'react';

interface Heart { id: number; x: number; y: number; }

export function PatMiki() {
  const [pats, setPats]       = useState(0);
  const [hearts, setHearts]   = useState<Heart[]>([]);
  const [wiggle, setWiggle]   = useState(false);
  const [reaction, setReaction] = useState('');
  const [squint, setSquint]   = useState(false);
  const zoneRef  = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  let heartId    = useRef(0);

  const reactions = [
    'purrrr...', 'mrrrow.', '*slow blink*', 'he approves.',
    '...more.', 'purrr purrr', '*kneads air*', 'miki is content.',
    'ok fine. pet again.', 'this is acceptable.', '*flops over*',
  ];

  const handlePat = useCallback((e: React.MouseEvent) => {
    if (!zoneRef.current) return;
    const rect = zoneRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPats(p => p + 1);

    const id1 = heartId.current++;
    const id2 = heartId.current++;
    setHearts(h => [...h,
      { id: id1, x, y: y - 10 },
      { id: id2, x: x + (Math.random() * 24 - 12), y: y - 20 },
    ]);
    setTimeout(() => setHearts(h => h.filter(h => h.id !== id1 && h.id !== id2)), 900);

    setWiggle(false);
    requestAnimationFrame(() => setWiggle(true));
    setTimeout(() => setWiggle(false), 380);

    setSquint(true);
    setTimeout(() => setSquint(false), 350);

    setReaction(reactions[Math.floor(Math.random() * reactions.length)]);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setReaction(''), 2200);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '8px 0 4px' }}>
      <div
        ref={zoneRef}
        onClick={handlePat}
        style={{ position: 'relative', width: 180, height: 180, cursor: 'pointer', userSelect: 'none', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
      >
        {/* Cat SVG — wiggle + squint driven by state */}
        <svg
          width="160" height="160" viewBox="0 0 160 160"
          style={{
            transformOrigin: '80px 160px',
            animation: wiggle ? 'mikiWiggle 0.35s ease' : 'none',
          }}
        >
          {/* ... paste the full cat SVG body from the widget above ... */}
        </svg>
        {/* Floating hearts */}
        {hearts.map(h => (
          <div key={h.id} style={{
            position: 'absolute', left: h.x, top: h.y,
            pointerEvents: 'none', fontSize: 16, color: '#f4a261',
            animation: 'heartFloat 0.9s ease forwards',
          }}>♥</div>
        ))}
      </div>

      <div style={{ fontSize: 11, color: 'var(--comment)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>
        {pats} pats
      </div>
      <div style={{ fontSize: 11, color: 'var(--comment)', fontFamily: 'var(--font-mono)', minHeight: 18, opacity: reaction ? 1 : 0, transition: 'opacity 0.3s' }}>
        {reaction}
      </div>
      <div style={{ fontSize: 10, color: 'var(--guide)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
        click miki to pat him
      </div>

      <style>{`
        @keyframes mikiWiggle {
          0%  { transform: rotate(0deg) scaleY(1); }
          15% { transform: rotate(-4deg) scaleY(0.94); }
          35% { transform: rotate(5deg) scaleY(0.96); }
          55% { transform: rotate(-3deg) scaleY(0.97); }
          75% { transform: rotate(2deg) scaleY(0.99); }
          100%{ transform: rotate(0deg) scaleY(1); }
        }
        @keyframes heartFloat {
          0%   { opacity: 1; transform: translateY(0) scale(1); }
          80%  { opacity: 0.6; }
          100% { opacity: 0; transform: translateY(-60px) scale(0.5); }
        }
      `}</style>
    </div>
  );
}