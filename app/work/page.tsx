'use client';

import { useState } from 'react';

interface Project {
  id:          number;
  title:       string;
  subtitle?:   string;
  description: string;
  long:        string;
  tech:        string[];
  tags:        string[];
  status:      'active' | 'wip' | 'archived';
  thumbnail?:  string;
  github?:     string;
  live?:       string;
  event?:      string;
}

const PROJECTS: Project[] = [
  {
    id:          1,
    title:       'SAPORA',
    subtitle:    'SAP Open Role Analysis',
    description: 'SAP job market intelligence dashboard. Tracks 173K+ roles, salaries, skill demand, and regional trends across the global SAP ecosystem.',
    long:        'Built to answer one question: where is the SAP job market actually heading? SAPORA aggregates live job data, maps it into a market treemap, ranks roles by demand and salary, and lets you query the ecosystem via an AI intelligence terminal powered by Claude.',
    tech:        ['React', 'TypeScript', 'Node.js', 'Claude API', 'Supabase', 'PostgreSQL', 'pgvector', 'Recharts', 'Vite'],
    tags:        ['typescript', 'react', 'nodejs', 'ai'],
    status:      'wip',
    thumbnail:   '/thumbnails/sapora.png',
    github:      'https://github.com/rffgrayson',
  },
  {
    id:          2,
    title:       'GOGuardian × TNG',
    subtitle:    'AI Fraud Prevention',
    description: 'Real-time AI fraud prevention layer built for TNG eWallet. Flags suspicious transactions and routes them to a Telegram trustee for approval.',
    long:        'Built for TNG FinHack 2026. A 3-layer risk pipeline — Layer 1 scores the transaction, Layer 2 runs AWS Bedrock for contextual analysis (later migrated to Groq Llama 3.3 for speed), Layer 3 applies Alibaba Cloud guardrails. High-risk transfers trigger a real-time Telegram Guardian alert for trustee approval before settlement. Full backend on AWS Lambda + API Gateway + DynamoDB.',
    tech:        ['React', 'TypeScript', 'Node.js', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'AWS Bedrock', 'Alibaba Cloud', 'Groq', 'Llama 3.3', 'CloudWatch'],
    tags:        ['typescript', 'nodejs', 'ai', 'aws', 'cloud' , 'backend'],
    status:      'active',
    thumbnail:   '/thumbnails/goguardian.png',
    event:       'TNG FinHack 2026',
    github:      'https://github.com/rffgrayson/GoGuardian',
  },
  {
    id:          3,
    title:       'infra-',
    subtitle:    'Portfolio API',
    description: 'Lightweight Go API serving as the backbone of this portfolio. Aggregates Last.fm, WakaTime, and GitHub data with in-memory caching.',
    long:        'A single Go binary deployed on Railway. Handles CORS, caches GitHub and WakaTime responses for 5 minutes to avoid rate limits, and proxies Last.fm now-playing data. Clean separation between the Next.js frontend and external APIs.',
    tech:        ['Go', 'Fiber', 'Last.fm API', 'WakaTime API', 'GitHub API', 'Railway'],
    tags:        ['go', 'backend'],
    status:      'active',
    github:      'https://github.com/rffgrayson/infra-',
  },
];

// All unique tags across projects
const ALL_TAGS = ['all', ...Array.from(new Set(PROJECTS.flatMap(p => p.tags))).sort()];

const STATUS_STYLE: Record<string, { bg: string; label: string }> = {
  active:   { bg: 'var(--green)',   label: 'active'   },
  wip:      { bg: 'var(--yellow)',  label: 'wip'      },
  archived: { bg: 'var(--comment)', label: 'archived' },
};

function InfraThumbnail() {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: '#0d1117',
      display: 'flex', flexDirection: 'column',
      justifyContent: 'center', padding: '20px',
      fontFamily: 'monospace',
    }}>
      <div style={{ color: '#58a6ff', fontSize: '10px', marginBottom: '12px', opacity: 0.6 }}>
        portfolio-api · railway.app
      </div>
      {[
        { method: 'GET', route: '/now-playing' },
        { method: 'GET', route: '/wakatime'    },
        { method: 'GET', route: '/github'      },
        { method: 'GET', route: '/health'      },
      ].map(e => (
        <div key={e.route} style={{ display: 'flex', gap: '10px', marginBottom: '6px', alignItems: 'center' }}>
          <span style={{ color: '#58a6ff', fontSize: '9px', fontWeight: 600, minWidth: '28px' }}>{e.method}</span>
          <span style={{ color: '#c9d1d9', fontSize: '10px' }}>{e.route}</span>
          <span style={{ color: '#3fb950', fontSize: '9px', marginLeft: 'auto' }}>200</span>
        </div>
      ))}
      <div style={{ marginTop: '14px', color: '#58a6ff', fontSize: '9px', opacity: 0.5 }}>
        Go · Fiber · Railway
      </div>
    </div>
  );
}

export default function WorkPage() {
  const [expanded,   setExpanded]   = useState<number | null>(null);
  const [activeTag,  setActiveTag]  = useState('all');

  const filtered = activeTag === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(activeTag));

  return (
    <div className="container">
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ margin: 0 }}>work</h2>
        <p style={{ color: 'var(--comment)', fontSize: '13px', marginTop: '6px' }}>
          things i&apos;ve built — personal projects, hackathons, and tools.
        </p>
      </div>

      {/* Tag filters */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
        {ALL_TAGS.map(tag => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            style={{
              fontSize:     '12px',
              padding:      '4px 12px',
              borderRadius: '4px',
              border:       `1px solid ${activeTag === tag ? 'var(--cyan)' : 'var(--guide)'}`,
              background:    activeTag === tag ? 'var(--cyan)' : 'transparent',
              color:         activeTag === tag ? 'var(--background)' : 'var(--comment)',
              cursor:       'pointer',
              fontFamily:   'inherit',
              transition:   'all 0.15s',
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Grid — 3 columns */}
      <div style={{
        display:               'grid',
        gridTemplateColumns:   'repeat(3, 1fr)',
        gap:                   '16px',
      }}>
        {filtered.map(p => {
          const isOpen = expanded === p.id;
          const status = STATUS_STYLE[p.status];

          return (
            <div key={p.id} style={{
              background:    'var(--current-line)',
              border:        '1px solid var(--guide)',
              borderRadius:  '10px',
              overflow:      'hidden',
              display:       'flex',
              flexDirection: 'column',
              transition:    'border-color 0.2s, transform 0.2s',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--cyan)';
                e.currentTarget.style.transform   = 'translateY(-2px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--guide)';
                e.currentTarget.style.transform   = 'translateY(0)';
              }}
            >
              {/* Thumbnail */}
              <div style={{
                width: '100%', aspectRatio: '16/9',
                overflow: 'hidden', background: 'var(--background)',
                position: 'relative', flexShrink: 0,
              }}>
                {p.thumbnail ? (
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                  />
                ) : (
                  <InfraThumbnail />
                )}

                {/* Badges */}
                <div style={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: '5px' }}>
                  {p.event && (
                    <span style={{
                      fontSize: '9px', padding: '2px 6px', borderRadius: '3px',
                      background: 'rgba(0,0,0,0.75)', color: 'var(--yellow)',
                      border: '1px solid var(--yellow)',
                    }}>{p.event}</span>
                  )}
                  <span style={{
                    fontSize: '9px', padding: '2px 6px', borderRadius: '3px',
                    background: status.bg, color: 'var(--background)', fontWeight: 600,
                  }}>{status.label}</span>
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ marginBottom: '6px' }}>
                  <span style={{ color: 'var(--yellow)', fontWeight: 700, fontSize: '14px' }}>
                    {p.title}
                  </span>
                  {p.subtitle && (
                    <div style={{ color: 'var(--comment)', fontSize: '11px', marginTop: '2px' }}>
                      {p.subtitle}
                    </div>
                  )}
                </div>

                <p style={{ color: 'var(--comment)', fontSize: '12px', lineHeight: 1.6, marginBottom: '10px' }}>
                  {p.description}
                </p>

                {/* Expanded */}
                {isOpen && (
                  <p style={{
                    color: 'var(--foreground)', fontSize: '12px', lineHeight: 1.7,
                    marginBottom: '10px', borderLeft: '2px solid var(--cyan)',
                    paddingLeft: '10px',
                  }}>
                    {p.long}
                  </p>
                )}

                {/* Tech */}
                <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  {p.tech.map(t => (
                    <span key={t} style={{
                      fontSize: '10px', padding: '2px 6px',
                      background: 'var(--background)', color: 'var(--cyan)', borderRadius: '3px',
                    }}>{t}</span>
                  ))}
                </div>

                {/* Links */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: 'auto' }}>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer"
                       style={{ color: 'var(--comment)', fontSize: '12px' }}>
                      github →
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer"
                       style={{ color: 'var(--cyan)', fontSize: '12px' }}>
                      live →
                    </a>
                  )}
                  <button
                    onClick={() => setExpanded(isOpen ? null : p.id)}
                    style={{
                      marginLeft: 'auto', background: 'none', border: 'none',
                      color: 'var(--comment)', fontSize: '11px', cursor: 'pointer',
                      fontFamily: 'inherit', padding: 0,
                    }}
                  >
                    {isOpen ? 'less ▲' : 'more ▼'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div style={{
          textAlign: 'center', padding: '48px',
          color: 'var(--comment)', fontSize: '13px',
          border: '1px dashed var(--guide)', borderRadius: '8px',
        }}>
          no projects with that tag yet.
        </div>
      )}

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .work-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 1024px) and (min-width: 769px) {
          .work-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}