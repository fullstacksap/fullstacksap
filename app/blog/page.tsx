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
    slug:        'why-i-still-learn-to-code',
    title:       'Why I Still Learn to Code (Instead of Just Vibe Coding)',
    description: "AI can generate working code faster than I ever will. So why am I still grinding fundamentals? Because knowing what the code is doing is the difference between a developer and a prompt monkey.",
    date:        '2026-06-01',
    tags:        ['Opinion', 'Engineering', 'Learning'],
    published:   false,
    externalUrl: '#',
    readTime:    '6 min',
  },
  {
    slug:        'odin-vs-fso',
    title:       'The Odin Project vs Full Stack Open — What I Actually Learned From Both',
    description: "I went through both curricula back to back. They're not competitors — they solve different problems. Here's what each one teaches, where they overlap, and which one you should start with depending on where you are.",
    date:        '2026-06-08',
    tags:        ['Learning', 'JavaScript', 'Opinion'],
    published:   false,
    externalUrl: '#',
    readTime:    '9 min',
  },
  {
    slug:        'which-frontend-framework',
    title:       'Which Frontend Framework Should You Actually Use?',
    description: "React, Vue, Svelte, Angular — everyone has an opinion and most of them are tribal. Here's a framework-agnostic breakdown of what actually matters when picking one for a real project.",
    date:        '2026-06-15',
    tags:        ['Frontend', 'JavaScript', 'Opinion'],
    published:   false,
    externalUrl: '#',
    readTime:    '8 min',
  },
  {
    slug:        'what-is-go',
    title:       'What is Go and Why You Should Use It',
    description: "Go isn't just another backend language. It's compiled, opinionated, and deliberately boring — and that's exactly why it's worth learning. A practical introduction to what Go is, how it thinks, and where it genuinely shines.",
    date:        '2026-06-22',
    tags:        ['Go', 'Backend', 'Architecture'],
    published:   false,
    externalUrl: '#',
    readTime:    '6 min',
  },
  {
    slug:        'npm-vulnerability-problem',
    title:       'Why npm is a Security Nightmare (And We Built It That Way)',
    description: "Supply chain attacks, typosquatting, compromised maintainers — npm vulnerabilities aren't random. They're the direct consequence of a culture that installs a package for everything. The over-reliance IS the attack surface.",
    date:        '2026-06-29',
    tags:        ['JavaScript', 'Security', 'Opinion', 'Engineering'],
    published:   false,
    externalUrl: '#',
    readTime:    '8 min',
  },
];

const ALL_TAGS = ['all', ...Array.from(new Set(POSTS.flatMap(p => p.tags))).sort()];

const TAG_COLORS: Record<string, string> = {
  Go:           'var(--cyan)',
  Backend:      'var(--green)',
  Architecture: 'var(--green)',
  Frontend:     'var(--purple)',
  JavaScript:   'var(--yellow)',
  Opinion:      'var(--comment)',
  Engineering:  'var(--comment)',
  Learning:     'var(--orange)',
  Security:     'var(--red)',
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
          thoughts on software engineering, backend systems, and the occasional opinion.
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