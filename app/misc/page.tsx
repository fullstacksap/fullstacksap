'use client';

import { useEffect, useState, useRef } from 'react';
import NowPlaying from '@/components/NowPlaying';
import { PatMiki } from '@/components/PatMiki';
// ── Types ──────────────────────────────────────────────────────────────────

interface AniListEntry {
  id:       number;
  status:   string;
  progress: number;
  media: {
    id:    number;
    title: { romaji: string; english: string | null };
    episodes:  number | null;
    chapters:  number | null;
    coverImage: { large: string };
    genres:    string[];
    averageScore: number | null;
    type: 'ANIME' | 'MANGA';
    siteUrl: string;
  };
}

interface SessionStats {
  clicks:     number;
  scrolls:    number;
  keypresses: number;
  distance:   number;
}

interface RecentTrack {
  name:   string;
  artist: string;
  image:  string;
  url:    string;
}

// ── German data ────────────────────────────────────────────────────────────

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const CURRENT_LEVEL = 'A1';

const WORD_OF_THE_DAY = {
  word:        'die Katze',
  translation: 'the cat',
  example:     'Meine Katze heißt Miko.',
  pos:         'noun · feminine',
};

const WORDS_TODAY: { word: string; translation: string; pos: string }[] = [
  { word: 'gut',         translation: 'good',        pos: 'adj' },
  { word: 'das Wasser',  translation: 'the water',   pos: 'noun · neuter' },
  { word: 'ich lerne',   translation: 'I learn',     pos: 'verb' },
  { word: 'die Straße',  translation: 'the street',  pos: 'noun · fem' },
  { word: 'morgen',      translation: 'tomorrow',    pos: 'adv' },
];

// ── AniList query ──────────────────────────────────────────────────────────

const ANILIST_QUERY = `
query ($username: String) {
  MediaListCollection(userName: $username, type: ANIME, status_in: [CURRENT, COMPLETED], sort: UPDATED_TIME_DESC) {
    lists { entries { id status progress media { id siteUrl type episodes title { romaji english } coverImage { large } genres averageScore } } }
  }
  MangaList: MediaListCollection(userName: $username, type: MANGA, status_in: [CURRENT, COMPLETED], sort: UPDATED_TIME_DESC) {
    lists { entries { id status progress media { id siteUrl type chapters title { romaji english } coverImage { large } genres averageScore } } }
  }
}`;

async function fetchAniList(): Promise<{ anime: AniListEntry[]; manga: AniListEntry[] }> {
  const res = await fetch('https://graphql.anilist.co', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ query: ANILIST_QUERY, variables: { username: 'rffgrayson' } }),
  });
  const { data } = await res.json();
  const flatten = (c: any): AniListEntry[] => c?.lists?.flatMap((l: any) => l.entries) ?? [];
  return {
    anime: flatten(data?.MediaListCollection).slice(0, 3),
    manga: flatten(data?.MangaList).slice(0, 3),
  };
}

// ── Gym / Body data ────────────────────────────────────────────────────────

const BODY_STATS = {
  weight:   73.2,
  bodyFat:  16.9,
  smm:      36.1,
  bmi:      26.4,
  score:    88,
};

const GYM_PRS: { lift: string; kg: number }[] = [
  { lift: 'squat',     kg: 120 },
  { lift: 'bench',     kg: 85  },
  { lift: 'deadlift',  kg: 135 },
  { lift: 'OHP',       kg: 55  },
];

// ── Shared styles ──────────────────────────────────────────────────────────

const card: React.CSSProperties = {
  background:   'var(--current-line)',
  border:       '0.5px solid var(--guide)',
  borderRadius: '10px',
  padding:      '14px 16px',
};

const cardLabel: React.CSSProperties = {
  fontSize:      '10px',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color:         'var(--comment)',
  marginBottom:  '12px',
  fontFamily:    'var(--font-mono, monospace)',
};

const sectionLabel: React.CSSProperties = {
  fontSize:      '10px',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color:         'var(--comment)',
  marginBottom:  '8px',
  fontFamily:    'var(--font-mono, monospace)',
  opacity:       0.7,
};


// ── Component ──────────────────────────────────────────────────────────────

export default function MiscPage() {
  const [anime,        setAnime]        = useState<AniListEntry[]>([]);
  const [manga,        setManga]        = useState<AniListEntry[]>([]);
  const [loading,      setLoading]      = useState(true);
  const [stats,        setStats]        = useState<SessionStats>({ clicks: 0, scrolls: 0, keypresses: 0, distance: 0 });
  // Fixed type: was "'Miki" (typo with stray apostrophe)
  const [recentTracks, setRecentTracks] = useState<RecentTrack[]>([]);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    fetchAniList()
      .then(({ anime, manga }) => { setAnime(anime); setManga(manga); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/now-playing`)
      .then(r => r.json())
      .then((data) => {
        if (data.recentTracks) {
          setRecentTracks(data.recentTracks.slice(0, 4));
        } else {
          setRecentTracks([data]);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onClick  = () => setStats(s => ({ ...s, clicks:     s.clicks + 1 }));
    const onKey    = () => setStats(s => ({ ...s, keypresses: s.keypresses + 1 }));
    const onScroll = () => setStats(s => ({ ...s, scrolls:    s.scrolls + 1 }));
    const onMove   = (e: MouseEvent) => {
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      lastPos.current = { x: e.clientX, y: e.clientY };
      setStats(s => ({ ...s, distance: s.distance + Math.sqrt(dx * dx + dy * dy) }));
    };
    document.addEventListener('click',     onClick);
    document.addEventListener('keydown',   onKey);
    document.addEventListener('wheel',     onScroll);
    document.addEventListener('mousemove', onMove);
    return () => {
      document.removeEventListener('click',     onClick);
      document.removeEventListener('keydown',   onKey);
      document.removeEventListener('wheel',     onScroll);
      document.removeEventListener('mousemove', onMove);
    };
  }, []);
  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Header */}
      <div>
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 500 }}>misc</h2>
        <p style={{ color: 'var(--comment)', fontSize: '13px', marginTop: '4px' }}>
          the non-work stuff. what i&apos;m watching, reading, learning, and lifting.
        </p>
      </div>

      {/* ── Row 1: Now Playing · Body Stats · Gym PRs ───────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>

        {/* Now Playing + Recently Played */}
        <div style={card}>
          <div style={cardLabel}>now playing</div>
          <NowPlaying />
          {recentTracks.length > 0 && (
            <div style={{ marginTop: '14px' }}>
              <div style={sectionLabel}>last played</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {recentTracks.map((t, i) => (
                  <a
                    key={i}
                    href={t.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
                  >
                    <img
                      src={t.image}
                      alt={t.name}
                      style={{ width: 28, height: 28, borderRadius: '3px', flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{
                        fontSize: '11px', fontWeight: 500, color: 'var(--foreground)',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      }}>
                        {t.name}
                      </div>
                      <div style={{
                        fontSize: '10px', color: 'var(--comment)',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      }}>
                        {t.artist}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Body Stats */}
        <div style={card}>
          <div style={cardLabel}>
            body stats{' '}
            <span style={{ fontSize: '9px', color: 'var(--comment)', textTransform: 'none', letterSpacing: 0, fontWeight: 400, opacity: 0.6 }}>
              — recomp
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
            <div>
              <div style={{ fontSize: '10px', color: 'var(--comment)', marginBottom: '2px' }}>weight</div>
              <div style={{ fontSize: '22px', fontWeight: 500, color: 'var(--foreground)' }}>
                {BODY_STATS.weight}<span style={{ fontSize: '12px', color: 'var(--comment)', marginLeft: '2px' }}>kg</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '10px', color: 'var(--comment)', marginBottom: '2px' }}>body fat</div>
              <div style={{ fontSize: '22px', fontWeight: 500, color: 'var(--green)' }}>
                {BODY_STATS.bodyFat}<span style={{ fontSize: '12px', color: 'var(--comment)', marginLeft: '2px' }}>%</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '12px' }}>
            {[
              { label: 'SMM',   value: `${BODY_STATS.smm} kg` },
              { label: 'BMI',   value: BODY_STATS.bmi },
              { label: 'score', value: `${BODY_STATS.score}/100` },
            ].map(({ label, value }) => (
              <div key={label} style={{
                background: 'var(--background)', borderRadius: '6px',
                padding: '6px 8px', border: '0.5px solid var(--guide)',
              }}>
                <div style={{ fontSize: '9px', color: 'var(--comment)', marginBottom: '2px' }}>{label}</div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--cyan)' }}>{value}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: '10px', color: 'var(--comment)', marginBottom: '4px' }}>weight trend (8w)</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '32px' }}>
            {[60, 65, 58, 70, 72, 68, 75, 80].map((h, i) => (
              <div key={i} style={{
                width: '14px', borderRadius: '2px 2px 0 0',
                height: `${h}%`,
                background: i === 7 ? 'var(--cyan)' : 'rgba(139,233,253,0.2)',
              }} />
            ))}
          </div>
          <div style={{ fontSize: '10px', color: 'var(--comment)', marginTop: '6px', opacity: 0.5 }}>
            from InBody scan
          </div>
        </div>

        {/* Gym PRs */}
        <div style={card}>
          <div style={cardLabel}>gym PRs</div>
          {GYM_PRS.map(({ lift, kg }) => (
            <div key={lift} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
              padding: '6px 0', borderBottom: '0.5px solid var(--guide)',
            }}>
              <span style={{ fontSize: '12px', color: 'var(--comment)' }}>{lift}</span>
              <span style={{ fontSize: '18px', fontWeight: 500, color: 'var(--foreground)' }}>
                {kg}<span style={{ fontSize: '12px', color: 'var(--comment)', marginLeft: '2px' }}>kg</span>
              </span>
            </div>
          ))}
          <div style={{ marginTop: '10px', fontSize: '10px', color: 'var(--comment)', opacity: 0.5 }}>1RM</div>
        </div>
      </div>

      {/* ── Row 2: Watching · Reading ───────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

        {/* Anime */}
        <div style={card}>
          <div style={cardLabel}>watching</div>
          {loading ? (
            <p style={{ color: 'var(--comment)', fontSize: '12px', fontStyle: 'italic' }}>loading from AniList...</p>
          ) : anime.length === 0 ? (
            <p style={{ color: 'var(--comment)', fontSize: '12px', fontStyle: 'italic' }}>nothing yet.</p>
          ) : (
            anime.map(e => <MediaRow key={e.id} entry={e} />)
          )}
          <a
            href="https://anilist.co/user/rffgrayson"
            target="_blank" rel="noreferrer"
            style={{ color: 'var(--comment)', fontSize: '11px', marginTop: '10px', display: 'inline-block' }}
          >
            view full list on AniList →
          </a>
        </div>

        {/* Manga */}
        <div style={card}>
          <div style={cardLabel}>reading</div>
          {loading ? (
            <p style={{ color: 'var(--comment)', fontSize: '12px', fontStyle: 'italic' }}>loading from AniList...</p>
          ) : manga.length === 0 ? (
            <p style={{ color: 'var(--comment)', fontSize: '12px', fontStyle: 'italic' }}>nothing yet.</p>
          ) : (
            manga.map(e => <MediaRow key={e.id} entry={e} />)
          )}
          <a
            href="https://anilist.co/user/rffgrayson"
            target="_blank" rel="noreferrer"
            style={{ color: 'var(--comment)', fontSize: '11px', marginTop: '10px', display: 'inline-block' }}
          >
            view full list on AniList →
          </a>
        </div>
      </div>

      {/* ── Row 3: German · Cats ────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

        {/* German */}
        <div style={card}>
          <div style={cardLabel}>learning german 🇩🇪</div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
            <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--foreground)' }}>Elementary</span>
            <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--cyan)' }}>{CURRENT_LEVEL}</span>
          </div>

          <div style={{ display: 'flex', gap: '4px', marginBottom: '6px' }}>
            {CEFR.map(lvl => (
              <div key={lvl} style={{
                flex: 1, height: '5px', borderRadius: '3px',
                background: CEFR.indexOf(lvl) <= CEFR.indexOf(CURRENT_LEVEL) ? 'var(--cyan)' : 'var(--guide)',
              }} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            {CEFR.map(lvl => (
              <span key={lvl} style={{ fontSize: '9px', color: lvl === CURRENT_LEVEL ? 'var(--cyan)' : 'var(--comment)' }}>
                {lvl}
              </span>
            ))}
          </div>

          <p style={{ fontSize: '11px', color: 'var(--comment)', lineHeight: 1.6, marginBottom: '14px' }}>
            Duolingo daily streak + grammar workbook. Target: B1 by end of 2026.
          </p>

          <div style={{
            background: 'var(--background)', border: '0.5px solid var(--guide)',
            borderRadius: '6px', padding: '10px 12px', marginBottom: '10px',
          }}>
            <div style={sectionLabel}>word of the day</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
              <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--cyan)' }}>{WORD_OF_THE_DAY.word}</span>
              <span style={{
                fontSize: '9px', padding: '2px 6px', borderRadius: '4px',
                background: 'rgba(139,233,253,0.12)', color: 'var(--cyan)',
                fontFamily: 'var(--font-mono, monospace)',
              }}>
                {WORD_OF_THE_DAY.pos}
              </span>
            </div>
            <div style={{ fontSize: '12px', color: 'var(--foreground)', marginBottom: '5px' }}>
              {WORD_OF_THE_DAY.translation}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--comment)', fontStyle: 'italic', lineHeight: 1.5 }}>
              &ldquo;{WORD_OF_THE_DAY.example}&rdquo;
            </div>
          </div>

          <div style={{
            background: 'var(--background)', border: '0.5px solid var(--guide)',
            borderRadius: '6px', padding: '10px 12px',
          }}>
            <div style={sectionLabel}>learned today</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {WORDS_TODAY.map(w => (
                <div key={w.word} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--foreground)' }}>{w.word}</span>
                  <span style={{ fontSize: '10px', color: 'var(--comment)' }}>{w.translation}</span>
                  <span style={{
                    fontSize: '9px', padding: '1px 5px', borderRadius: '4px',
                    background: 'var(--guide)', color: 'var(--comment)',
                    fontFamily: 'var(--font-mono, monospace)',
                  }}>
                    {w.pos}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cats */}
        <div style={card}>
            <PatMiki />
        </div>
      </div>

      {/* ── Session stats strip ──────────────────────────────────────── */}
      <div style={{ ...card, padding: '12px 16px' }}>
        <div style={{ ...cardLabel, marginBottom: '10px' }}>this session</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
          {[
            { label: 'clicks',     value: stats.clicks },
            { label: 'scrolls',    value: stats.scrolls },
            { label: 'keypresses', value: stats.keypresses },
            { label: 'mouse dist', value: `${(stats.distance / 1000).toFixed(1)}m` },
          ].map(({ label, value }) => (
            <div key={label} style={{
              background: 'var(--background)', borderRadius: '6px',
              padding: '8px 10px', border: '0.5px solid var(--guide)',
            }}>
              <div style={{ fontSize: '10px', color: 'var(--comment)', marginBottom: '2px' }}>{label}</div>
              <div style={{ fontSize: '16px', fontWeight: 500, color: 'var(--green)' }}>{value}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// ── MediaRow ───────────────────────────────────────────────────────────────

function MediaRow({ entry }: { entry: AniListEntry }) {
  const title     = entry.media.title.english ?? entry.media.title.romaji;
  const total     = entry.media.type === 'ANIME' ? entry.media.episodes : entry.media.chapters;
  const unit      = entry.media.type === 'ANIME' ? 'ep' : 'ch';
  const isCurrent = entry.status === 'CURRENT';

  return (
    <a
      href={entry.media.siteUrl}
      target="_blank" rel="noreferrer"
      style={{
        textDecoration: 'none', display: 'flex', gap: '10px',
        alignItems: 'center', padding: '7px 0', borderBottom: '0.5px solid var(--guide)',
      }}
    >
      <img
        src={entry.media.coverImage.large}
        alt={title}
        style={{ width: 34, height: 48, objectFit: 'cover', borderRadius: '3px', flexShrink: 0 }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          color: 'var(--foreground)', fontSize: '12px', fontWeight: 500,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: '3px',
        }}>
          {title}
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <span style={{
            fontSize: '10px', padding: '2px 5px', borderRadius: '4px',
            background: isCurrent ? 'rgba(80,250,123,0.12)' : 'var(--guide)',
            color: isCurrent ? 'var(--green)' : 'var(--comment)',
            fontFamily: 'var(--font-mono, monospace)',
          }}>
            {isCurrent ? (entry.media.type === 'ANIME' ? 'watching' : 'reading') : 'completed'}
          </span>
          <span style={{ fontSize: '10px', color: 'var(--comment)' }}>
            {entry.progress}{total ? `/${total}` : ''} {unit}
          </span>
          {entry.media.averageScore && (
            <span style={{ fontSize: '10px', color: '#ffb86c', marginLeft: 'auto' }}>
              ★ {(entry.media.averageScore / 10).toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </a>
  );
}