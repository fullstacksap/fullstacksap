'use client';

import { useState, useEffect, useRef } from 'react';

export type Theme = 'clean' | 'terminal' | 'dracula' | 'nord' | 'paper';

const THEMES: {
  id: Theme;
  label: string;
  desc: string;
  swatches: string[];
}[] = [
  {
    id: 'clean',
    label: 'clean',
    desc: 'system preference',
    swatches: ['#f7f7f5', '#0069a5', '#1e7e34', '#c0392b'],
  },
  {
    id: 'terminal',
    label: 'terminal',
    desc: 'retro CRT',
    swatches: ['#221a0f', '#088649', '#889b4a', '#dc3958'],
  },
  {
    id: 'dracula',
    label: 'dracula',
    desc: 'dark purple',
    swatches: ['#282a36', '#bd93f9', '#50fa7b', '#ff5555'],
  },
  {
    id: 'nord',
    label: 'nord',
    desc: 'cool blue-grey',
    swatches: ['#2e3440', '#88c0d0', '#a3be8c', '#bf616a'],
  },
  {
    id: 'paper',
    label: 'paper',
    desc: 'ink on parchment',
    swatches: ['#f4f0e8', '#1a5276', '#2d5a27', '#8b2020'],
  },
];

interface Props {
  current: Theme;
  onChange: (theme: Theme) => void;
}

export default function ThemePicker({ current, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(v => !v)}
        title="Change theme"
        style={{
          background: 'var(--current-line)',
          border: '1px solid var(--guide)',
          color: 'var(--foreground)',
          padding: '4px 10px',
          borderRadius: '6px',
          cursor: 'pointer',
          fontFamily: 'inherit',
          fontSize: '13px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span>◐</span>
        <span>{current}</span>
      </button>

      {open && (
        <div className="theme-picker-panel">
          <h3>theme</h3>
          <div className="theme-options">
            {THEMES.map(t => (
              <button
                key={t.id}
                className={`theme-option ${current === t.id ? 'active' : ''}`}
                onClick={() => { onChange(t.id); setOpen(false); }}
              >
                <span className="theme-label">{t.label}</span>
                <div className="theme-swatch" style={{ marginLeft: 'auto' }}>
                  {t.swatches.map((c, i) => (
                    <span key={i} style={{ backgroundColor: c }} />
                  ))}
                </div>
                {current === t.id && <span className="theme-active-dot" style={{ marginLeft: '8px' }} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}