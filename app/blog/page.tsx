'use client';

import { useState } from 'react';

interface Post {
  slug:        string;
  title:       string;
  description: string;
  date:        string;
  tags:        string[];
  published:   boolean;
  externalUrl?: string;
  readTime:    string;
}

const POSTS: Post[] = [
  {
    slug:        'rap-vs-cap',
    title:       'RAP vs CAP: When to Use Which',
    description: "Both are SAP's answer to modern app development. RAP lives on ABAP. CAP lives on Node.js or Java. They're not interchangeable — picking the wrong one midproject is painful. Here's the decision framework.",
    date:        '2026-06-01',
    tags:        ['RAP', 'CAP', 'Architecture', 'SAP BTP'],
    published:   false,
    externalUrl: '#',
    readTime:    '6 min',
  },
  {
    slug:        'fiori-before-rap',
    title:       'Learn Fiori Before You Touch RAP',
    description: "Everyone jumps into RAP annotations and wonders why nothing clicks. Fiori is the why behind all of it — the UX model, the OData contract, the floorplans. Skip it and you're just copy-pasting XML you don't understand.",
    date:        '2026-06-08',
    tags:        ['Fiori', 'RAP', 'ABAP', 'Beginners'],
    published:   false,
    externalUrl: '#',
    readTime:    '7 min',
  },
  {
    slug:        'abap-grow-up',
    title:       'ABAP Devs: Old RICEFW Isn\'t Enough Anymore',
    description: "If your entire skillset is classical reports, BAPIs, and user exits, you're already behind. CPI, BTP, CAP, RAP, OData — this is the job now. Here's what the modern ABAP developer actually looks like.",
    date:        '2026-06-15',
    tags:        ['ABAP', 'Opinion', 'SAP BTP', 'Engineering'],
    published:   false,
    externalUrl: '#',
    readTime:    '8 min',
  },
  {
    slug:        'cpi-iflow-patterns',
    title:       'CPI iFlow Patterns You\'ll Actually Use in Production',
    description: "Content-based routing, splitter-gather, exception subprocess, idempotency checks — the patterns that come up over and over in real enterprise integrations. Not theory. Stuff from actual go-lives.",
    date:        '2026-06-22',
    tags:        ['CPI', 'Integration', 'SAP BTP', 'Architecture'],
    published:   false,
    externalUrl: '#',
    readTime:    '9 min',
  },
  {
    slug:        'btp-cloud-foundry-primer',
    title:       'SAP BTP on Cloud Foundry: What You Actually Need to Know',
    description: "XSUAA, service bindings, manifest.yml, CF CLI, destination service — BTP on CF has a learning curve that nobody documents well. A no-fluff primer on how it actually works before you touch CAP or any custom app deployment.",
    date:        '2026-06-29',
    tags:        ['SAP BTP', 'Cloud Foundry', 'XSUAA', 'Architecture'],
    published:   false,
    externalUrl: '#',
    readTime:    '8 min',
  },
  {
    slug:        'odata-v4-deep-dive',
    title:       'OData V4 in SAP: Beyond the Basics',
    description: "Most SAP devs know enough OData to get Fiori working. Few understand $expand, $filter, draft handling, or why your batch request is silently failing. This is the gap between knowing OData and actually owning it.",
    date:        '2026-07-06',
    tags:        ['OData', 'RAP', 'Fiori', 'Engineering'],
    published:   false,
    externalUrl: '#',
    readTime:    '10 min',
  },
];

const ALL_TAGS = ['all', ...Array.from(new Set(POSTS.flatMap(p => p.tags))).sort()];

const TAG_COLORS: Record<string, string> = {
  RAP:          'var(--cyan)',
  CAP:          'var(--green)',
  ABAP:         'var(--purple)',
  Fiori:        'var(--orange)',
  OData:        'var(--yellow)',
  CPI:          'var(--red)',
  Integration:  'var(--red)',
  'SAP BTP':    'var(--cyan)',
  'Cloud Foundry': 'var(--green)',
  XSUAA:        'var(--yellow)',
  Architecture: 'var(--comment)',
  Engineering:  'var(--comment)',
  Opinion:      'var(--comment)',
  Beginners:    'var(--orange)',
};

export default function BlogPage() {
  const [activeTag, setActiveTag] = useState('all');

  const filtered = activeTag === 'all'
    ? POSTS
    : POSTS.filter(p => p.tags.includes(activeTag));

  return (
    <div className="container">

      {/* ── Header ──────────────────────────────────────────────────── */}
      <div style={{ marginBottom: '8px' }}>
        <h2 style={{ margin: 0 }}>writing</h2>
        <p style={{ color: 'var(--comment)', fontSize: '13px', marginTop: '6px' }}>
          technical posts on SAP, modern ABAP, BTP, and enterprise integration. no fluff.
        </p>
      </div>

      {/* ── Tag filters ──────────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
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

      {/* ── Posts ────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filtered.map(post => (
          <a
            key={post.slug}
            href={post.externalUrl ?? '#'}
            target={post.externalUrl && post.externalUrl !== '#' ? '_blank' : undefined}
            rel="noreferrer"
            style={{
              display:        'flex',
              justifyContent: 'space-between',
              alignItems:     'flex-start',
              padding:        '16px 18px',
              background:     'var(--current-line)',
              borderRadius:   '8px',
              border:         '1px solid var(--guide)',
              textDecoration: 'none',
              gap:            '16px',
              transition:     'border-color 0.15s',
              cursor:         'pointer',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--cyan)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--guide)')}
          >
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px', flexWrap: 'wrap' }}>
                <span style={{ color: 'var(--foreground)', fontSize: '14px', fontWeight: 600 }}>
                  {post.title}
                </span>
              </div>
              <p style={{ color: 'var(--comment)', fontSize: '12px', lineHeight: 1.6, margin: '0 0 10px 0' }}>
                {post.description}
              </p>
              <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                {post.tags.map(tag => (
                  <span key={tag} style={{
                    fontSize:     '10px',
                    padding:      '1px 7px',
                    borderRadius: '3px',
                    background:   'var(--background)',
                    color:        TAG_COLORS[tag] ?? 'var(--comment)',
                  }}>{tag}</span>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0 }}>
              <span style={{ color: 'var(--comment)', fontSize: '11px' }}>
                {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
              <span style={{ color: 'var(--guide)', fontSize: '11px' }}>
                {post.readTime}
              </span>
            </div>
          </a>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{
          textAlign:    'center',
          padding:      '48px',
          color:        'var(--comment)',
          fontSize:     '13px',
          border:       '1px dashed var(--guide)',
          borderRadius: '8px',
        }}>
          no posts with that tag yet.
        </div>
      )}
    </div>
  );
}