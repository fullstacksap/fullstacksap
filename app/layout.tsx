'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemePicker, { type Theme } from '@/components/ThemePicker';
import { GithubIcon, LinkedinIcon, TwitterIcon, EmailIcon, ResumeIcon } from '@/components/icons';
import './globals.css';

const NAV_LINKS = [
  { href: '/',      label: 'home' },
  { href: '/work',  label: 'work' },
  { href: '/blog',  label: 'blog' },
  { href: '/ai',    label: 'ai'   },
  { href: '/misc',  label: 'misc' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('clean');
  const pathname = usePathname();

  useEffect(() => {
    const saved = localStorage.getItem('theme') as Theme | null;
    if (saved) setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <html lang="en" data-theme="clean">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Lora:ital,wght@0,400;0,600;1,400&family=Fira+Code:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>

        {/* ── Nav ─────────────────────────────────────────────────────── */}
        <header>
          <nav style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={pathname === href ? 'active' : ''}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="contact">
            <a href="https://github.com/rffgrayson" target="_blank" rel="noreferrer" title="GitHub"
               style={{ color: 'var(--comment)', display: 'flex', alignItems: 'center' }}>
              <GithubIcon size={18} color="currentColor" />
            </a>
            <a href="https://x.com/rffgrayson" target="_blank" rel="noreferrer" title="Twitter/X"
               style={{ color: 'var(--comment)', display: 'flex', alignItems: 'center' }}>
              <TwitterIcon size={18} color="currentColor" />
            </a>
            <a href="mailto:ariffazman485@gmail.com" title="Email"
               style={{ color: 'var(--comment)', display: 'flex', alignItems: 'center' }}>
              <EmailIcon size={18} color="currentColor" />
            </a>
            <ThemePicker current={theme} onChange={setTheme} />
          </div>
        </header>

        {/* ── Page content ────────────────────────────────────────────── */}
        <main style={{ minHeight: 'calc(100vh - 120px)', paddingBottom: '80px' }}>
          {children}
        </main>

        {/* ── Footer ──────────────────────────────────────────────────── */}
        <footer style={{
          borderTop:      '1px solid var(--guide)',
          padding:        '24px 20px',
          marginTop:      'auto',
        }}>
          <div style={{
            maxWidth:       '900px',
            margin:         '0 auto',
            display:        'flex',
            justifyContent: 'space-between',
            alignItems:     'center',
            flexWrap:       'wrap',
            gap:            '12px',
          }}>
            {/* left — name + tagline */}
            <div>
              <div style={{ color: 'var(--foreground)', fontWeight: 600, marginBottom: '4px' }}>
                Ariff A.
              </div>
              <div style={{ color: 'var(--comment)', fontSize: '12px' }}>
                building on  web. Sometimes the cloud too.
              </div>
            </div>

            {/* center — links */}
            <div style={{ display: 'flex', gap: '20px' }}>
              {NAV_LINKS.map(({ href, label }) => (
                <Link key={href} href={href} style={{
                  color: 'var(--comment)', fontSize: '13px', textDecoration: 'none',
                }}>
                  {label}
                </Link>
              ))}
            </div>

            {/* right — socials + built with */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <a href="https://github.com/rffgrayson" target="_blank" rel="noreferrer"
                   style={{ color: 'var(--comment)', fontSize: '13px' }}>github</a>
                <a href="https://linkedin.com/in/aryff" target="_blank" rel="noreferrer"
                   style={{ color: 'var(--comment)', fontSize: '13px' }}>linkedin</a>
                <a href="mailto:ariffazman485@gmail.com"
                   style={{ color: 'var(--comment)', fontSize: '13px' }}>email</a>
              </div>
              <div style={{ color: 'var(--guide)', fontSize: '11px' }}>
                built with Next.js · Go · deployed on Vercel
              </div>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}