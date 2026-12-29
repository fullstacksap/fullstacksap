---
name: fullstacksap-design
description: Design system and component rules for fullstacksap.com. Read before touching any page, component, style, theme, icon, background or diagram.
---

# fullstacksap design

The site is **a small paper town that runs on SAP**. The landing page shows the town in 3D.
Every other page is one of its places: it has one paper colour and one paper object, and its
tiles show the thing itself (code that runs, a board that flips, a machine you can break).
Ariff's references: easyui.site, amicro.dev, rareui.com, reactbits.dev, recent.design.

Rule of thumb: **a tile shows the real thing.** Real tcodes, real lessons, real status. A
picture of an object is for finding your way: the train is Integration Suite on every page.

## Brand

- The name is **fullstackSAP**: one word, lowercase "fullstack", uppercase "SAP".
  Never "Full Stack SAP", "FullstackSAP" or "fullstack/sap". "SAP" is blue
  (`text-brand`) wherever the name is set as a logo; in running text it stays plain.
- The mark is the angular F: a forward-leaning F in two pieces (top bar; middle bar with a stem that tapers to a point), with a lighter facet on the lower piece. Colours: `#0070f2`, facet `#8ec2ff` (`#a9d0ff` on the blue tile).
  Files in `public/brand/`: `mark.svg` (no background), `icon.svg` (white F on a
  blue tile: favicon, app icon, avatar), `wordmark-light.svg` / `wordmark-dark.svg`
  (mark + name, text outlined so no font is needed), `icon-192.png`, `icon-512.png`.
  `app/icon.svg`, `app/apple-icon.png` and `public/favicon.ico` are made from `icon.svg`.
- In components use `BrandMark` and `BrandName` from `app/components/Brand.tsx`.
- Don't redraw, recolour or stretch the mark. Edit the SVG and regenerate the PNGs.

## Tokens

All colours are CSS variables in `app/globals.css`, mapped to Tailwind via `@theme inline`.
The page is the sky over the town: a blue night (`.dark`, the default) and a bright day (`:root`).
Components read tokens (`bg-card`, `text-prose`, `bg-hover`…), so both themes work by themselves.

| Token | Night | Day | Use |
| --- | --- | --- | --- |
| `--background` | `#0a1024` | `#eaf2ff` | page |
| `--card` | `#131b38` | `#ffffff` | neutral cards and tools |
| `--foreground` | `#f1f4ff` | `#0d1637` | text |
| `--muted-foreground`, `--dim` | `#aeb9dc`, `#8c98c2` | `#46527a`, `#566189` | second and third text, both AA |
| `--primary` | `#0070f2` | `#0062d6` | SAP blue: buttons |
| `--brand-text` | `#74b4ff` | `#0055bd` | links |
| `--stage` | `#1c2f7d` | `#8cc3ff` | the ground under a lab machine |

### Paper colours

`tone-blue`, `tone-sky`, `tone-sun`, `tone-coral`, `tone-mint`, `tone-lilac`. An element with one
of these classes sets `--tone` (the paper), `--on-tone` (the text on it) and `--tone-deep` (its side).
Use `bg-tone` and `text-on-tone` inside. They are the same by day and by night.

- `lib/look.ts` says which path or page wears which colour and object. Nothing else decides it.
- Two neighbouring tiles never have the same colour.
- On a coloured tile, text is `--on-tone` only: no blue links, no `text-dim`. Links are underlined.
- Status colours (`live`, `warn`, `destructive`) are for neutral cards. They can't be read on paper colours.

### Type

- Headlines (`h1` to `h3`, `font-heading`): **Bricolage Grotesque**, 700 or 800, tight tracking.
- Text: **Inter**. Code, file names and the departure board: **JetBrains Mono**, and nothing else.

| Role | Size |
| --- | --- |
| Landing h1 | `clamp(58px, min(6.7vw, 12.5svh), 112px)`, leading 0.88 |
| Page h1 (`PageHead`) | `clamp(38px, 5.4vw, 74px)`, a long title `clamp(32px, 4.3vw, 56px)` |
| Section h2 | `clamp(30px, 4.2vw, 54px)` |
| Tile title | 23 to 32px |
| Lesson text | 17.5px, leading 1.72 |
| Everything else | 14px or more. Nothing under 13px |

Labels are written like sentences. No capitals with wide spacing, no small line above each heading.

### Shape

- Tiles and cards: radius 22 to 28px. Buttons: 14px. The page is `max-w-300`; bars that hold it are `max-w-316` with `md:px-8`.
- Depth is a hard side, like cut paper: `.key` and `.tile:hover`. No soft glows, no glass, no blurred shadows.

## The town

`app/components/town/`: `scene.ts` is plain three.js, `Town.tsx` puts it on the page, `doors.ts` says where each building leads.

- `Town.tsx` shows a picture first (`public/town/town-night.webp`, `town-day.webp`), then loads three.js when the browser is idle.
  Never import `scene.ts` from anything else: it's 156 KB.
- It draws only while you see it. With reduced motion it stands still, without WebGL or with data saver the picture stays.
- A click on the letters switches the power, with sound. It wakes up by itself after 1.5 seconds, without sound.
- Everything the canvas can do is also a real link or button beside it.
- New building: add it in `scene.ts` with a `userData.id`, add its sign to `PLACES`, and its link to `doors.ts`.

### Objects and pictures

The objects in `public/town/` come from code in `scripts/sprites/`, in the same paper style. Change the code, not the picture.

| Script | Makes |
| --- | --- |
| `sprites.ts` + `render.py` | one object for each path and page |
| `picture.py` | the town before three.js has loaded, and `assets/town-lit.webp` for the share image |
| `labs.py` | the lab machines for their tiles |

Use them through `PaperObject`. They are decoration: no alt text, never the only sign of anything.

## Components

Reuse these. Build a new one only when none fits, and add it to this list.

| Component | Rules |
| --- | --- |
| `Section` | Every section. The first one on a page gets `h1` and turns into the coloured `PageHead`. `wears="practice"` picks the look when the id isn't one. |
| `PageHead` | The coloured header alone, for lessons and posts. |
| `PathTile`, `TrackGrid` | A learning path as a tile. The first one is wide. On phones the object stands beside the text. |
| `PaperObject` | A picture from `public/town/`. |
| `.key` (`primaryButton`) | The button you can press. `key-paper` for the second one, `key-sun` for Run. |
| `.head-action` | The button in a page header. `Section` adds it around `action`. |
| `Panel` | A neutral card with a name and a fact on the right. |
| `Toc` | "On this page" beside a lesson or post, and the yellow bar that shows how far you are. |
| `CodeBlock`, `highlight()` | Code is coloured on the server for both themes (`lib/highlight.ts`). |
| `Callout`, `Tcode` | In every MDX file without an import. Tip is mint, gotcha is coral, a real project is sun. One callout per screen of text. |
| `Upcoming` | Something that isn't built yet: blurred, not clickable, labelled. Never a dead link. |
| `Hero`, `RunAbap`, `CaseFile`, `Toolbox`, `TodayBoard`, `Dots`, `WhyNow`, `Faq` | The landing page, in this order. |
| `FlapBoard` | The departure board with tcodes. |
| `SapDiagram`, `CodeWindow` | The system map, and the window whose code changes step by step. Steps in `sap-flow-steps.ts`: real commands and file names. |
| `Workspace`, `CodeEditor`, `ChallengeList` | Practice. Sets are worked out from language and topics in `ChallengeList`. A solved challenge takes the colour of its set. |
| `Quiz`, `TaskCard`, `.ticket` | Exam practice. |
| `FilterList`, `Inline` | Long lists with search. One line with `code` and **bold** from a data file. |
| `BtpTrack`, `IflowLine` | The lab machines: white paper on `.lab-stage`. New labs follow the `sap-3d-lab` skill. |
| `Nav`, `SearchDialog` | Seven links on desktop, a full-screen menu below 1024px. New page types go into `lib/search.ts`. |
| `createStore`, `useMounted` | Anything kept in the visitor's browser. Never read `localStorage` in a component. |

## System-to-system diagrams (Animated Beam)

Source: Magic UI `animated-beam` (registry `magicui.design/r/animated-beam.json`),
layout ideas from ui-layouts.com's Animated Beam examples. Copy it into
`components/magicui/`.

- Nodes use the SAP product symbols in `public/icon/` (PNG or SVG that Ariff
  supplied). **Never redraw or recolour an SAP logo.** If a symbol is missing,
  use a neutral mono text node, not a homemade logo.
- Landing map (`SapDiagram`): systems connect to each other, not to one
  hub, following the original HeroModel. Zones (SAP BTP, On-premise, Develop),
  orthogonal routes, a pill on every line naming what travels (IDoc, OData,
  events…), and a legend for the three link types. Laid out on a 640 x 560 grid
  so HTML tiles and SVG lines stay aligned at any width.
- Beams animate only while the diagram is on screen and stop under
  `prefers-reduced-motion`. The diagram has an `aria-label`, and a text list
  of the same flow is available to screen readers.
- In lessons, a `SystemFlow` replaces a paragraph only when it shows a real
  flow the lesson explains. Never decorative.

## Motion

Things move because somebody did something: pressed, pointed, scrolled there. What moves by itself is the
town, the departure board, the system map and the code window, and only while you can see them.
Tokens: `--ease-out`, `--dur-fast` 150ms, `--dur-base` 280ms, `--dur-slow` 520ms.

| Moment | How |
| --- | --- |
| Press | `.key` sinks into its side, like the letters in the town |
| Point at a tile | It lifts 5px and its object leans |
| Theme switch | The other time of day opens in a circle from the button |
| Page change | The new page lifts 8px (`app/template.tsx`) |
| First load | `.enter` with `--i`, 70ms apart |
| Scroll | `.reveal` rises 16px. Scroll-driven CSS, no JS |

- Everything stops under `prefers-reduced-motion`, and the page is complete without it.
- Don't put `position: sticky` or `fixed` inside a `.reveal` block: the transform breaks them.

## Icons

- Controls: `lucide-react`. Social: `react-icons/fa6` through `SocialIcon`.
- SAP product symbols: only the files in `public/icon/`. Certification badges: only `public/certs/`. Never draw your own.

## Banned

- A hero with three feature cards under it
- Code samples with made-up commands or output, invented numbers, fake testimonials
- Gradients in text or tiles, glow, glass
- Emoji
- Anything about Ariff on the landing page. That's on /about and /team only
- Dead links: anything unfinished uses `Upcoming`
- A coloured header without its own object, or an object in the wrong place (the robot is AI, not "help")

## Accessibility and phones

- Check 390px and 1440px, by day and by night. No page scrolls sideways.
- Text has a contrast of 4.5:1 or more, also on the paper colours (that's why `--on-tone` is dark on all but blue).
- Everything works with the keyboard and shows `focus-visible:ring-2 ring-ring`.
- Decoration is `aria-hidden`. Touch targets are at least 40px high.

## Share images

`lib/og.tsx` draws them (1200x630, `next/og`): the page's colour and object, the title in Bricolage Grotesque, the logo on
paper. Pass `wears` with the path or page. Without it you get the town at night, which is for the landing page.
Fonts are in `assets/fonts/`. Check one with `curl localhost:3000/<route>/opengraph-image -o og.png`.

## Progress

Lesson progress lives in the browser (`lib/progress.ts`, localStorage key
`fss-progress-v1`, `useSyncExternalStore`, synced across tabs). Components in
`app/components/progress/`: `MarkDone` (end of every lesson), `TrackProgress`
(path page: N of M, one segment per live lesson, Start/Continue button) and
`LessonNumber` (the number becomes a check when done), `PathCount` ("3 of 8 done" on a tile). When sign-in ships, the browser store is merged into the account.

