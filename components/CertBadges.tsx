'use client';

import { useState } from 'react';

interface Cert {
  name:        string;
  date?:       string;
  url?:        string;
  inProgress?: boolean;
}

interface CertGroup {
  label:  string;
  bg:     string;
  border: string;
  text:   string;
  certs:  Cert[];
}

const CERT_GROUPS: CertGroup[] = [
  {
    label:  'AWS',
    bg:     '#232f3e',   // AWS dark
    border: '#ff9900',   // AWS orange
    text:   '#ff9900',
    certs: [
      {
        name: 'Solutions Architect — Associate (SAA-C03)',
        inProgress:  true,
      },
    ],
  },
];

export default function CertBadges() {
  const [active, setActive] = useState<string | null>(null);

  const toggle = (label: string) =>
    setActive(prev => prev === label ? null : label);

  return (
    <div style={{ display: 'flex', gap: '6px', margin: '10px 0', flexWrap: 'wrap' }}>
      {CERT_GROUPS.map(g => (
        <div key={g.label} style={{ position: 'relative' }}>
          <span
            onClick={() => toggle(g.label)}
            style={{
              fontSize:     '11px',
              padding:      '3px 9px',
              borderRadius: '4px',
              border:       `1px solid ${g.border}`,
              background:    active === g.label ? g.border : g.bg,
              color:         active === g.label ? g.bg : g.text,
              cursor:       'pointer',
              userSelect:   'none',
              display:      'inline-block',
              fontWeight:    500,
              letterSpacing: '0.02em',
              transition:   'all 0.15s',
            }}
          >
            {g.label} {active === g.label ? '▾' : '✦'}
          </span>

          {active === g.label && (
            <div style={{
              position:   'absolute',
              top:        'calc(100% + 6px)',
              left:        0,
              background: 'var(--lighter-background)',
              border:     `1px solid ${g.border}`,
              borderRadius:'6px',
              padding:    '10px 12px',
              minWidth:   '280px',
              zIndex:      100,
              boxShadow:  '0 4px 20px rgba(0,0,0,0.35)',
            }}>
              <div style={{
                fontSize:      '10px',
                color:          g.border,
                marginBottom:  '8px',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontWeight:     600,
              }}>
                {g.label} certifications
              </div>

              {g.certs.map((cert, i) => (
                <div key={cert.name} style={{
                  display:        'flex',
                  justifyContent: 'space-between',
                  alignItems:     'center',
                  padding:        '6px 0',
                  borderBottom:   i < g.certs.length - 1 ? '1px solid var(--guide)' : 'none',
                  gap:            '8px',
                }}>
                  <div style={{ flex: 1 }}>
                    {cert.url && !cert.inProgress ? (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: g.border, fontSize: '12px', textDecoration: 'none' }}
                      >
                        {cert.name} ↗
                      </a>
                    ) : (
                      <span style={{
                        color:     cert.inProgress ? 'var(--comment)' : 'var(--foreground)',
                        fontSize:  '12px',
                        fontStyle: cert.inProgress ? 'italic' : 'normal',
                      }}>
                        {cert.name}{cert.inProgress ? ' ⏳' : ''}
                      </span>
                    )}
                  </div>
                  {cert.date && (
                    <span style={{ color: 'var(--comment)', fontSize: '11px', flexShrink: 0 }}>
                      {cert.date}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}