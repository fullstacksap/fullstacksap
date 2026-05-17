'use client';

import { useEffect, useState, useRef } from 'react';
import { getFeaturedWork } from '@/lib/workData';
import { getLatestPosts } from '@/lib/blogData';
import NowPlaying from '@/components/NowPlaying';
import CertBadges from '@/components/CertBadges';

// ── Types ──────────────────────────────────────────────────────────────────
interface WakaStats {
  timeCoding: string;
  mainProject: string;
  mainEditor: string;
  dailyAverage: string;
  languages: { name: string; text: string; percent: number }[];
}

// ── Constants ──────────────────────────────────────────────────────────────
const ONLINE_STATUSES = [
  'online', 'coding', 'building stuff', 'fixing legacy code',
  'reviewing PRs', 'deploying', 'reading docs', 'debugging',
  'writing tests', 'refactoring',
];
const OFFLINE_STATUSES = [
  'offline', 'sleeping', 'touching grass', 'away from keyboard',
  'taking a break', 'out in the world', 'living life', 'probably sleeping',
];
const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6', JavaScript: '#f7df1e', Python: '#3776ab',
  Java: '#007396', Go: '#00add8', Rust: '#dea584', 'C++': '#f34b7d',
  C: '#555555', HTML: '#e34c26', CSS: '#563d7c', ABAP: '#4d10ad',
};

const TAG_COLORS: Record<string, string> = {
  SAP:          'var(--blue)',
  ABAP:         'var(--purple)',
  CAP:          'var(--cyan)',
  BTP:          'var(--cyan)',
  RAP:          'var(--purple)',
  Fiori:        'var(--orange)',
  Go:           'var(--cyan)',
  Backend:      'var(--green)',
  Architecture: 'var(--green)',
  JavaScript:   'var(--yellow)',
  Opinion:      'var(--comment)',
  Engineering:  'var(--comment)',
  Security:     'var(--red)',
  npm:          'var(--red)',
};

type Platform = 'substack' | 'medium-sap' | 'medium-swe';

const PLATFORM_BADGE: Record<Platform, { label: string; color: string }> = {
  'substack':   { label: 'substack',     color: 'var(--orange)' },
  'medium-sap': { label: 'medium · SAP', color: 'var(--green)'  },
  'medium-swe': { label: 'medium · SWE', color: 'var(--cyan)'   },
};

// Inline blog posts for homepage (keep in sync with blog page or import from shared source)
const HOME_POSTS = [
  {
    slug:        'rap-vs-cap',
    title:       'RAP vs CAP: When to Use Which',
    description: "Both are modern SAP frameworks. One lives on ABAP. One lives on Node.js/Java. Picking wrong is expensive.",
    date:        '2026-06-15',
    tags:        ['RAP', 'CAP', 'SAP BTP', 'Architecture'],
    externalUrl: '#',
    platform:    'medium-swe' as Platform,
    readTime:    '6 min',
  },
  {
    slug:        'learn-fiori-first',
    title:       'Learn Fiori Before You Touch RAP',
    description: "Everyone jumps straight into RAP annotations and wonders why nothing makes sense. Fiori is the why behind all of it.",
    date:        '2026-06-22',
    tags:        ['Fiori', 'RAP', 'ABAP', 'Beginners'],
    externalUrl: '#',
    platform:    'medium-swe' as Platform,
    readTime:    '5 min',
  },
  {
    slug:        'abap-grow-up',
    title:       'ABAP Devs: Old RICEFW Isn\'t Enough Anymore',
    description: "If your entire skillset is classical reports and BAPIs, you're already behind. CPI, BTP, CAP, BPA — this is the job now.",
    date:        '2026-07-01',
    tags:        ['ABAP', 'SAP BTP', 'CPI', 'Opinion'],
    externalUrl: '#',
    platform:    'medium-swe' as Platform,
    readTime:    '7 min',
  },
];

// External link icon
function ExternalLinkIcon({ size = 13, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    >
      <path d="M11 4H4V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V13"
        stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <path d="M9 15L20 4"
        stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <path d="M15 4H20V9"
        stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

// placeholder thumbnails per project id
const THUMBS: Record<string, string> = {};

const featured    = getFeaturedWork(4);
const latestPosts = getLatestPosts(3);

// ── Component ──────────────────────────────────────────────────────────────
export default function Home() {
  const [statusText, setStatusText]   = useState('checking status...');
  const [isOnline,   setIsOnline]     = useState(false);
  const [wakaStats,  setWakaStats]    = useState<WakaStats | null>(null);
  const [showLangs,  setShowLangs]    = useState(true);
  const statusIndexRef                = useRef(0);

  // ── GitHub status ──────────────────────────────────────────────────────
  useEffect(() => {
    async function fetchGH() {
      try {
        const res    = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/github`);
        const events = await res.json();
        if (!events.length) { setIsOnline(false); return; }
        const hrs = (Date.now() - new Date(events[0].created_at).getTime()) / 36e5;
        setIsOnline(hrs < 1);
      } catch { setIsOnline(false); }
    }
    fetchGH();
    const id = setInterval(fetchGH, 5 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  // ── Status rotation ────────────────────────────────────────────────────
  useEffect(() => {
    const list = isOnline ? ONLINE_STATUSES : OFFLINE_STATUSES;
    statusIndexRef.current = 0;
    setStatusText(list[0]);
    const id = setInterval(() => {
      statusIndexRef.current = (statusIndexRef.current + 1) % list.length;
      setStatusText(list[statusIndexRef.current]);
    }, 2500);
    return () => clearInterval(id);
  }, [isOnline]);

  // ── WakaTime ───────────────────────────────────────────────────────────
  useEffect(() => {
    async function fetchWaka() {
      try {
        const res  = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/wakatime`);
        const data = await res.json();
        setWakaStats({
          timeCoding:   data.timeCoding   ?? '0h 0m',
          mainProject:  data.mainProject  ?? 'N/A',
          mainEditor:   data.mainEditor   ?? 'N/A',
          dailyAverage: data.dailyAverage ?? '0h 0m',
          languages:    data.languages    ?? [],
        });
      } catch {
        setWakaStats({
          timeCoding: '5h 12m', mainProject: 'portfolio',
          mainEditor: 'VS Code', dailyAverage: '1h 05m',
          languages: [
            { name: 'TypeScript', text: '2.5h', percent: 48 },
            { name: 'Go',         text: '1.0h', percent: 19 },
            { name: 'ABAP',       text: '0.8h', percent: 15 },
            { name: 'HTML',       text: '0.6h', percent: 11 },
          ],
        });
      }
    }
    fetchWaka();
    const id = setInterval(fetchWaka, 5 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const dotColor = isOnline ? 'var(--green)' : 'var(--comment)';

  return (
    <div className="container">

      {/* ── Quote ─────────────────────────────────────────────────────── */}
      <div className="quote-section">
        <div className="quote-text">&ldquo;Until death, all defeats are psychological.&rdquo;</div>
      </div>

      {/* ── Profile ───────────────────────────────────────────────────── */}
      <div className="profile-section">
        <div className="profile-details">
          <h1>Ariff A.</h1>
          <div className="subtitle">building on web. sometimes the cloud too.</div>


          <div className="status">
            <span className="status-dot" style={{ backgroundColor: dotColor }} />
            <span>{statusText}</span>
          </div>

          <div className="reading">
            currently studying:{' '}
            <a href="https://medium.com/@brunomenz.dev/how-i-became-a-solutions-architect-a-personal-journey-6af511054446"
               className="studying-link" target="_blank" rel="noreferrer">
              Becoming a Solution Architect
            </a>
          </div>

          <NowPlaying />
        </div>

        {/* ASCII portrait */}
        <pre id="ascii-art" style={{ fontSize: '4px', lineHeight: 1 }}>
{`
                                                                            !!~~~~!!!
                                                                         ^:::::::::::::::^
                                                                       ^^:::::.......::::........^
                                                                 ^^:.............................::^^
                                                            ~^..................................::...:^
                                                        ~^:........................:^.....:.::.^^^:....^
                                                      ^^::................::.~^.^^:..^7: ...:^:^^~::^::...^
                                                     :..........:....~^.:^:.:^^::^^^:.:~^. ....^!:::..^!:..:
                                                    : .   ...:.~~:..:^!!^^:..^~..!:::.:........::.....::...
                                                    ~        .:~:::..:.~~.:^........::.....................:
                                                    .          :. ..........:. ... ....... .........  ..  ...:
                                                    .            .. ...  ....     .   .....    .             ....::^
                                                   .                  .    ...          ....                  .^^^^
                                                   .                                       .                   .
                                                    ^                                                            .
                                                  ~^                                                            . ^
                                                    ~~                                                          .:^
                                                   ^^.       !:                                    :~.          .!
                                                     ^:       ..                                   7P!          ^!
                                                      :       G@&::!   .  ^.   ^~            7~    Y#J         :!
                                                      ^       &@@5 ?. .~? 5@#Y^.Y.   .:..J5:.BB7  .JP~         ~
                                                       .^.    ^!J^:#~?G:J:^#&&&B7.?5^#&#5BBP^GGB:.J7.        ...
                                                         ^^. :^^5J?##@@#57777??JJJ&@&@@&BGGGGGGG?55.         .~^^
                                                           ^.:~~YYP@@@@@@&#&&&&@@@@@@@@&GGGGGGGJPPG7          .!
                                                            ^~~~^7&@@@&&@@@@@@@@@@&@@@@#GGGGGGJ7BGGBY.         .
                                                                ^JGBBGPB&&&&&&&&@@@@@@@BGGGGGP~!GGGGGP7^      . 
                                                                  ^!55B&@@@@@@@&&&@&&@&GGGGPJ!!^GGGB#GBB^     ^^
                                                                    75JJJYPGBGB#&&@@@@#GPY?!7~!~PGG&&GGY.    :J
                                                                     7555PGGBB&@@@@@&B5?~777!~~~PB&@&G5:     ^&P!~
                                                                      ?GB&&&&@@@@&#PJ!77:7!!!^~!#@@@&5~      ~&&#?
                                                                      ^5&@@@@@&&BY7~!~?!:^~~7^^Y@@@@B!       5@@@&&@&GY
                                                                       !G####GY7!!!~~~!~::!!7~^#@@@#?.   ...:@@@@@&@@@@&GY
                                                                         777~7Y!7!!!.^!!::!7P~Y@@@#?........P@@@@@&@@@@@@@#G
                                                                            ?#&G!!!!::~!^:?PGY&@@#J........~@@@@@&&@@@@@@@@@@#PJ
                                                                        7J7Y&&&5..^!~^:7J?GGG&@&BJ........:&@@@@@#&@@@@@@@@@@@@@BY
                                                                   7?YPB#GG&#&?   .7~^:7JB&B#@&B7.........5@@@@@@B@@@@@@@@@@@@@@@@&
                                                             7?YGBB##&&#PB&#&!    ?5J~75#&@&@&G!.........^@@@@@@@#@@@@@@@@@@@@@@@@@@@&
                                                        7?5B&@@@@@@####PB###!    ~JGG?G&@@&@&P~..........#@@@@@@#&@@@@@@@@@@@@@@@@@@@@@@G
                                                       #&@@@@@@@@@@@##5B##&!    .JPGG5#@@@@&5^..........?@@@@@@@B@@@@@@@@@@@@@@@@@@@@@@@@@&
                                                    &@@@@@@@@@@@@@@@@PB##&?     ?5GGPB@@&#P5^..........:&@@@@@@&&@@@@@@@@@@@@@@@@@@@@@@@@@@@@G
                                                  @@@@@@@@@@@@@@@@@@B&@&&J     !^!PGB&#BGYY:...........5@@@@@@@B@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@#
                                                @@@@@@@@@@@@@@@@@@@#&@@@G.    :JJ^^PPJ7!7J:...........^@@@@@@@@B@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@&
                                              @@@@@@@@@@@@@@@@@@@@#&@@@#:... .?YBG~:~?YY?.............P@@@@@@@#&@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@&5!
                                            @@@@@@@@@@@@@@@@@@@@@&#@@@&:.....?YGGGGPGP5!.............^@@@@@@@@G@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@&&&@@&
                                           @@@@@@@@@@@@@@@@@@@@@@B@@@&^.:...~55GGGGG5Y^..............P@@@@@@@&B@@@@&@@@@@@@@@@@@@@@@@@@@@@@@&&&&@@@@@@
                                       GG&&@@@@@@@@@@@@@@@@@@@@@B@@@@!.::::.JJPPPP5Y?...............^@@@@@@@@#&@@@@#@@@@@@@@@@@@@@@@@@@@@@&#&@@@@@@@@@
                                     &@@@@G@@@@@@@@@@@@@@@@@@@&#G&&&#B#######&&&&#P!.......... .....P@@@@@@@@G@@@@@#@@@@@@@@@@@@@@@@@@@@@#&@@@@@@@@@@@
                                   &@@@@@BB@@@@@@@@@@@@@@@@&##&&@&&&&&&&&&&&&###G5^......... ......^@@@@@@@@&#@@@@@#@@@@@@@@@@@@@@@@@@@&#@@@@@@@@@@@@@
                                  @@@&@@&?&@@@@@@@@@@@@&&##&&&&#BBGGGGGGGPPPPP5Y7.......... .......P@@@@@@@@B&@@@@&&@@@@@@@@@@@@@@@@@@#&@@@@@@@@@@@@@@
                                 @@@&#@&#~@@@@@@@@@@&&##&&@&#GGPPPPPPPGGPPGGP5Y~.........  .......:@@@@@@@@@G@@@@@&&@@@@@@@@@@@@@@@@@B&@@@@@@@@@@@@@@@
                                @@@&#G&#G7@@@@@@&&##&&@@&&BGGGGPPPGGGGPPPGG5Y?.........  .........?&@@@@@@@@B@@@@@&&@@@@@@@@@@@@@@@@B@@@@@@@@@@@@@@@@@
                               @@@&##P##55@@@&##&&&@@@&#BGPGGGGPGGPPPGGGGP55~ ........  ..........B#@@@@@@@#&@@@@@#&@@@@@@@@@@@@@@@G@@@@@@@@@@@@@@@@@@
                         G@@&&&@@&###BP&J5###&&@@@@&&BGGGGGP555P7:....::~5?. .......  ...........!&##@@@@@@B@@@@@@#&@@@@@@@@@@@@@@B&@@@@@@@@@@@@@@@@@@
                        @@@@@@&&BGB##BYBB&&@@@&&&#BGGGGGGG5YG&&#.       ^~  .......  ............P###&@@@@@G@@@@@@#&@@@@@@@@@@@@@B&@@@@@@@@@@@@@@@@@@@
                       &&&&&&GPBP5JG#&&&@&&##BBGGPGGGGGPPYB@@@@!            .....   ............:#####@@@@&#@@@@@@##@@@@@@@@@@@@##@@@@@@@@@@@@@@@@@@@@
               &&@@@&&B&@@@@PPGG#&&&&&#BGGGPPPGGGGGGGPP#&#@@&#P            .....  ..............?&#####@@@#&@@@@@@#B@@@@@@@@@@@&B@@@@@@@@@@@@@@@@@@@@@
            @@@@@@@@@@@@@&#JYPB&&&#GGPPPGPGGGGGGGGPPG&@@#&&###:            ....  ...............B######&@@G@@@@@@@#G&@@@@@@@@@@B@@@@@@@@@@@@@@@@@@@@@@
          B&&#####&&@@&###JPGG#BGPPPPPPPPPPGGGGPPPB&@@@&G###&J            ...  ................~########&@B@@@@@@@&G&@@@@@@@@@B&@@@@@@&@@@@@@@@@@@@@@@
         Y##&&&@@@@@&####PYGPGGPPPPPPPPPPGGGGP5G#@@@@@#5####B.            ..  .................Y#########B#@@@@@@@&G#@@@@@@@@#B@@@@@@&&@@@@@@@@@@@@@@@
        G&@@@@@@@@&#####BJGGPPPPPP5PPPPPPGGP5G&@@@@@##PG###&7            .   ..................B#########5#@@@@@@@&P#&@@@@@@&P&@@@@@&#@@@@@@@@@@@@@@@@
      B@@@@@@@@@@&######JPGPPPPP5Y5PPPPPGPYG&@@@@@&###5####G               .................  ~##########JB&@@@@@@@P##@@@@&&PB@@@@@##&@@@@@@@@@@@@@@@@
     @@@@@@@@@@@&######PYGPPPP55PPPPPPPP55J@@@@@&####PG####~              ................    5#########BJ##&@@@@@@P##&@@@BGG#@@@@BP#@@@@@@@@@@@@@@@@@
   #@@@@@@@@@@@&######B?GGP5JYPPPPPPPP5J5&5#@@&######5####G              ...............     .##########BJ###&@@@@@PB##@@&YP##@@@B5#&@@@@@@@@@@@@@@@@@
  #@@@@@@@@@@@&#######JPGY!~!PPPPPPP5YGB5#5B&&######5G####!              .............       7##########GY###B&@@@@PG#B&@G7#B#@@BYB#@@@@@@@@@@@@@@@@@@
  @@&################G?Y~^!JPPPPPPPYP##BY#5B#######BY####B               ............        P###BBBBBB#P5#B#BB&@@@BP#B#@5GBB#@#YGB&@@@@@@@@@@@@@@@@@@
  @&B################P777YPPPPPPP55B###BJ#YB#######5G####7               ..........         .##BBBBBBBB#5P#BBBBB#@@&5#BB&YBJB##YP#B&@@@@@@@@@@@@@@@@@@
  &&#################B?PPPPPPP5YYG#####BJ#JB######BY####B.               .... ...           7#BBBBBBBBB#55#BBBBBB#@@JBBBG?PJBBPYBB#@@@@@@@@@@@@@@@@@@@
  B&B#################Y5PPP555PG#######BJBJ#######5G####J                 .   ..            P#BBBBBBBBB#Y5#BBBBBBB#@YGBBG?YPBB?BBB&@@@@@@@@@@@@@@@@@@
  ?&##################B?5Y5PGB#########BJG5######BY#####.                 .  .             .BBBBBBBBBBBBY5BBBBBBBBB#B5BBPJJGBY5BB#@@@@@@@@@@@@@@@@@@@
   P##BBBBB##BBBB##BB##YJB####B#####BB#B?YG##B###5P####5      .~.         ...              ~#BBBBBBBBBBB55BBBBBBBBBBBJBB5??BGJBBB&@@@@@@@&&&&&&&&&&&&&
`}
        </pre>
      </div>

      {/* ── Work history ──────────────────────────────────────────────── */}
      <div className="section">
        <h2>work</h2>

        <div className="item">
  <div className="item-header">
    <div>
      <a href="https://www.deloitte.com" className="company" target="_blank" rel="noreferrer">Big 4</a>
      <span className="role"> — Software Engineer, SAP</span>
    </div>
    <span className="dates">(oct &apos;24 - present)</span>
  </div>
  <ul className="description" style={{ margin: '8px 0', paddingLeft: '20px', lineHeight: 1.8 }}>
    <li>Fixed things that would&apos;ve cost the company millions. Compensation: roughly 0.1% of that. It&apos;s fine.</li>
    <li>Senior work, junior pay. APIs, integrations, databases, live cutovers.</li>
    <li>Hired as SAP backend. Somehow also does frontend. Didn&apos;t break prod at least.</li>
  </ul>
 <p className="stack">ABAP · SAP BTP · CAP · Fiori · OData · Node.js · REST APIs · CPI · Cloud Foundry · S/4HANA · Enterprise Integration</p>
</div>

        <div className="item">
          <div className="item-header">
            <div>
              <span className="company">Createne</span>
              <span className="role"> — Lead Software Engineer</span>
            </div>
            <span className="dates">(oct &apos;23 - sep &apos;24)</span>
          </div>
          <ul className="description" style={{ margin: '8px 0', paddingLeft: '20px', lineHeight: 1.8 }}>
            <li>Built a web studio. Made cool things for cool people. Invoiced them. Sometimes cried.</li>
            <li>Architecture, UI, deployment — all me. Would do it again probably.</li>
          </ul>
          <p className="stack">React · Next.js · WebFlow · Node.js · Supabase · Three.js · TypeScript</p>
        </div>
      </div>

      {/* ── Coding stats ──────────────────────────────────────────────── */}
      <div className="coding-stats-section">
        <h2 className="section-title">
          coding stats <span className="week-label">(this week)</span>
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '10px',
          marginBottom: '16px',
        }}>
          {[
            { label: 'time coding',   value: wakaStats?.timeCoding   ?? '--' },
            { label: 'main project',  value: wakaStats?.mainProject  ?? '--' },
            { label: 'main editor',   value: wakaStats?.mainEditor   ?? '--' },
            { label: 'daily average', value: wakaStats?.dailyAverage ?? '--' },
          ].map(({ label, value }) => (
            <div key={label} style={{
              background:    'var(--current-line)',
              border:        '1px solid var(--guide)',
              borderRadius:  '6px',
              padding:       '10px 12px',
            }}>
              <div style={{ color: 'var(--comment)', fontSize: '11px', marginBottom: '4px' }}>{label}</div>
              <div style={{ color: 'var(--green)', fontWeight: 600, fontSize: '15px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</div>
            </div>
          ))}
        </div>

        <div className="language-breakdown">
          <div className="breakdown-header" onClick={() => setShowLangs(v => !v)} style={{ cursor: 'pointer' }}>
            {showLangs ? '> language breakdown' : '˅ language breakdown'}
          </div>
          {showLangs && (
            <div id="languages-list">
              {!wakaStats && <div className="loading">loading coding stats...</div>}
              {wakaStats?.languages.map(lang => (
                <div key={lang.name} className="language-item">
                  <div className="language-header">
                    <span className="language-name">{lang.name}</span>
                    <span className="language-stats">{lang.text} ({lang.percent.toFixed(1)}%)</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{
                      width: `${lang.percent}%`,
                      backgroundColor: LANG_COLORS[lang.name] ?? '#7285b7',
                    }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Projects ──────────────────────────────────────────────────── */}
      <div className="section" style={{ marginTop: '48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0 }}>projects</h2>
          <a href="/work" style={{ color: 'var(--cyan)', fontSize: '13px' }}>view all →</a>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          marginBottom: '48px',
        }}>
          {featured.map(item => (
            <div key={item.id} style={{
              background:    'var(--current-line)',
              border:        '1px solid var(--guide)',
              borderRadius:  '10px',
              overflow:      'hidden',
              transition:    'border-color 0.2s, transform 0.2s',
              cursor:        'pointer',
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
                position: 'relative',
              }}>
                <img
                  src={item.preview ?? THUMBS[item.id]}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                {/* status badge over thumbnail */}
                <span style={{
                  position: 'absolute', top: 8, right: 8,
                  fontSize: '10px', padding: '2px 7px', borderRadius: '3px',
                  background: item.status === 'active' ? 'var(--green)' : 'var(--comment)',
                  color: 'var(--background)', fontWeight: 600,
                }}>
                  {item.status}
                </span>
              </div>

              {/* Card body */}
              <div style={{ padding: '14px' }}>
                <div style={{ color: 'var(--yellow)', fontWeight: 600, fontSize: '14px', marginBottom: '6px' }}>
                  {item.title}
                </div>
                <p style={{ color: 'var(--comment)', fontSize: '12px', lineHeight: 1.6, marginBottom: '10px' }}>
                  {item.description}
                </p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  {item.tech.slice(0, 3).map(t => (
                    <span key={t} style={{
                      fontSize: '11px', padding: '2px 7px',
                      background: 'var(--background)', color: 'var(--cyan)', borderRadius: '3px',
                    }}>{t}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {item.github && <a href={item.github} target="_blank" rel="noreferrer" style={{ color: 'var(--comment)', fontSize: '12px' }}>github →</a>}
                  {item.link   && <a href={item.link}   target="_blank" rel="noreferrer" style={{ color: 'var(--cyan)',    fontSize: '12px' }}>live →</a>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Writing ─────────────────────────────────────────────────── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ margin: 0 }}>writing</h2>
          <a href="/blog" style={{ color: 'var(--cyan)', fontSize: '13px' }}>view all →</a>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {HOME_POSTS.map(post => {
            const badge = PLATFORM_BADGE[post.platform];
            return (
              <a
                key={post.slug}
                href={post.externalUrl}
                style={{
                  textDecoration: 'none',
                  display:        'flex',
                  justifyContent: 'space-between',
                  alignItems:     'flex-start',
                  padding:        '14px 16px',
                  background:     'var(--current-line)',
                  borderRadius:   '8px',
                  border:         '1px solid var(--guide)',
                  gap:            '16px',
                  transition:     'border-color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--cyan)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--guide)')}
              >
                <div style={{ flex: 1 }}>
                  {/* Title + platform badge */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                    <span style={{ color: 'var(--foreground)', fontSize: '14px', fontWeight: 600 }}>
                      {post.title}
                    </span>
                  </div>

                  <div style={{ color: 'var(--comment)', fontSize: '12px', marginBottom: '8px' }}>
                    {post.description}
                  </div>

                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {post.tags.slice(0, 3).map(tag => (
                      <span key={tag} style={{
                        fontSize:     '10px',
                        padding:      '1px 6px',
                        background:   'var(--background)',
                        color:        TAG_COLORS[tag] ?? 'var(--comment)',
                        borderRadius: '3px',
                      }}>{tag}</span>
                    ))}
                  </div>
                </div>

                {/* Right side */}
                <div style={{
                  display:        'flex',
                  flexDirection:  'column',
                  alignItems:     'flex-end',
                  gap:            '4px',
                  flexShrink:     0,
                }}>
                  <span style={{ color: 'var(--comment)', fontSize: '11px' }}>
                    {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

      </div>

    </div>
  );
}