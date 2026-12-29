---
name: fullstacksap-design
description: Design system and component rules for fullstacksap.com. Read before touching any page, component, style, theme, icon, background or diagram.
---

# fullstacksap design

The look is a **technical reference**, not a startup landing page. References Ariff
chose: deep-ml.com (near-black, monospace headlines, previews that show the real
product) and aiengineeringfromscratch.com (curriculum grid, "start where you are",
facts instead of hype). Stripe's "connect to existing systems" diagram is the
reference for system-to-system flows.

Rule of thumb: **every element must teach or navigate.** If it only decorates, cut it.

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

All colours are CSS variables in `app/globals.css` and mapped to Tailwind via
`@theme inline`. Never hard-code a hex value in a component; add a token instead.

### Colour

| Token | Dark (default) | Light | Use |
| --- | --- | --- | --- |
| `--background` | `#0a0a0b` | `#fafaf9` | page |
| `--card` | `#111113` | `#ffffff` | panels, cards |
| `--foreground` | `#ededee` | `#18181b` | body text, headings |
| `--muted-foreground` | `#9b9ba3` | `#52525b` | secondary text |
| `--dim` | `#6e6e76` | `#71717a` | labels, meta (large or uppercase only) |
| `--border` | `rgba(255,255,255,.09)` | `rgba(0,0,0,.09)` | all hairlines |
| `--primary` | `#0070f2` | `#0064d9` | SAP blue: primary fills only |
| `--brand-text` | `#4c9aff` | `#0058c2` | blue text and links (AA on its background) |
| `--live` | `#34d399` | `#047857` | "live" pills |
| `--prose` | `#c9c9cf` | `#3f3f46` | long-form text |

Blue is used sparingly: links, the active track, one accent per section. No other
accent hues. No gradients except the masks used to fade backgrounds.

### Theme modes

- **Dark is the default; light is the second theme.** `next-themes` with
  `attribute="class"`, `defaultTheme="dark"`, a toggle in the nav; the reader's
  choice is remembered. (`app/components/ThemeProvider.tsx`, `ThemeToggle.tsx`)
- Light tokens live on `:root`, dark on `.dark`. Components only read tokens
  (`bg-card`, `text-prose`, `bg-hover`, `text-live`…), so both themes work without
  per-component code. Never use `white/…` or `black/…` utilities.
- **A "Horizon / UI5" theme is deferred.** It is just a third token set, so it stays
  cheap to add later, but every component would have to be checked in three themes.
  Revisit after the guides have real readers.

### Type

- Headings, labels, code, numbers: **JetBrains Mono** (`font-heading`, `font-mono`).
- Body and lesson prose: **Inter** (`font-sans`). Never set long prose in mono.

| Role | Size | Weight |
| --- | --- | --- |
| Hero H1 | `clamp(38px, 5.6vw, 68px)`, leading 1.02, tracking -0.04em | 800 |
| Section H2 | `clamp(26px, 3.2vw, 40px)`, leading 1.1 | 700 |
| Lesson H2 | 1.4rem | 700 |
| Body | 16–17.5px, leading 1.75 in lessons | 400 |
| Label (`.label`) | 11px mono, uppercase, tracking 0.12em | 400 |

### Spacing, radius, layout

- Content max width `max-w-300` (75rem). Lesson column ~680px.
- Section rhythm: `pt-14` with a top hairline (`border-t border-border`).
- Radius: cards `rounded-xl`, pills `rounded-full`, inputs `rounded-md`.
- Depth comes from hairlines and a flat offset shadow (`shadow-[4px_4px_0_0_…]`)
  on the one highlighted card. No soft glows, no glassmorphism stacks.

## Components

Reuse these. Build a new one only when none fits, and add it to this list.

| Component | Where | Rules |
| --- | --- | --- |
| `Section` | `app/components/Section.tsx` | Every page section. Eyebrow → title → intro. |
| `Panel` | `app/components/home/Panel.tsx` | Previews with a URL-style caption bar. Show real content, never mock data. |
| `Upcoming` | `app/components/Upcoming.tsx` | Anything not built yet: blurred, not clickable, labelled. Never a dead link. |
| `TrackGrid` | `app/components/TrackGrid.tsx` | Curriculum cards. Counts come from content files. |
| **CodeBlock** | MDX `pre` | Language label, copy button (`navigator.clipboard`, "Copied" state for 2s), horizontal scroll, no line wrapping. |
| **Tcode** | MDX `<Tcode>SE80</Tcode>` | Mono badge. Optional `title` prop shows the transaction name on hover and to screen readers. |
| **Callout** | MDX `<Callout type="tip|gotcha|real-project">` | tip = blue rule, gotcha = amber rule, real-project = neutral with a "From a real project" label. Max one per screen of text. |
| **LessonProgress** | lesson page + path page | Marks lessons done in `localStorage` (wrap in try/catch; it can be missing). Shows "3 of 10 done" on the path page. No accounts. |
| **PathMap** | `/guides` and each path page | The order of paths and lessons as a line of nodes: done, current, next, upcoming. Answers "what next" at a glance. |
| **SystemFlow** | MDX and landing | Animated Beam diagram for system-to-system flows (see below). Landing version: `app/components/home/SapLandscape.tsx`. |
| `Callout`, `Tcode` | `lib/mdx-components.tsx` | Available in every MDX file without importing. |
| `CodeBlock` | `app/components/mdx/CodeBlock.tsx` | Renders every fenced code block. |
| `BtpTrack` | `app/components/labs/BtpTrack.tsx` | Lab 01's machine: a ball rolls through seven gates and stops at the first broken one. New labs follow the `sap-3d-lab` skill. |
| `Workspace`, `CodeEditor` | `app/components/practice/` | A challenge: task, hints, data and solution on the left, editor and tests on the right. CodeMirror takes its colours from `--code-*` tokens. The ABAP engine loads only on pages that run ABAP. |
| `Level`, `EngineTag`, `primaryButton`, `quietButton` | `app/components/practice/bits.tsx` | Difficulty in `live` / `warn` / `destructive`, and the two button styles for tools. |
| `Quiz`, `TaskCard` | `app/components/certifications/` | Multiple choice (learn, timed, repeat the wrong ones) and a task with timer and checklist. |
| `FilterList` | `app/components/reference/FilterList.tsx` | A long list with search and groups. All rows are in the HTML. |
| `Inline` | `app/components/Inline.tsx` | One line with `code`, **bold** and *italic* from a data file. |
| `createStore`, `useMounted` | `lib/store.ts` | Anything kept in the visitor's browser. Never read `localStorage` in a component. |
| `ProfileCard` | `components/reactbits/` | About page only. |
| `Hero`, `SapMark`, `SapDiagram` | `app/components/home/` | Landing hero. "SAP" in the headline is the 3D mark; clicking it lights the Stripe-style system map (zones, routed lines, labelled pills, three link types: integration / migration / development). Click again to reset. |
| `HeroHeadline` | `app/components/home/HeroHeadline.tsx` | The H1: two React Bits `StrokeText` lines (blue outline draws, fill wipes in, redraws on hover). One font size for both lines, fitted to the container; real text in an sr-only span. |
| `RotatingPaths` | `app/components/home/RotatingPaths.tsx` | Ends the hero intro: React Bits `RotatingText` on a `--primary` pill, inline after "learn" in a slot sized to the longest term, so changing terms never reflow the page. Terms are Ariff's list in SAP's own wording, one per path area. Pauses on hover; static list under reduced motion; screen readers get the list once. |
| `CaseFile` | `app/components/home/CaseFile.tsx` | Landing: HomeCrew situations mapped to the path that solves each (CountUp stats from content files). Only open paths link; one link to /guides for the full list. Don't put `TrackGrid` on the landing page: that is /guides. |
| `TodayBoard` | `app/components/home/TodayBoard.tsx` | Landing: one challenge, one question and one tcode, new each day. The server sends yesterday, today and tomorrow; the visitor's calendar picks. |
| `RunAbap` | `app/components/home/RunAbap.tsx` | Landing: real ABAP with a Run button. The engine loads on the first click, never before. |
| `Nav`, `SearchDialog` | `app/components/` | Seven links on desktop, a full-screen menu below 1024px. Search opens with `/` or Ctrl+K and reads `/search-index.json` (`lib/search.ts`): add new page types there. |
| `ProgressBoard` | `app/components/progress/` | `/progress`: everything the browser remembers, with save and load. |
| `WhyNow` | `app/components/home/WhyNow.tsx` | Landing: dated SAP changes, what each means, the path that covers it, and a source link. Every date needs a source; re-check before editing. |
| `CodeWindow` | `app/components/home/CodeWindow.tsx` | One window whose chrome follows the step: terminal (`zsh — cwd`, `$` prompt, no line numbers) or editor (VS Code-style file tabs with type badge, line numbers). Code morphs between steps (shiki-magic-move + shiki JS engine, CDS grammar in `lib/cds-grammar.ts`). Time per step scales with line count; pauses on hover/focus; segmented progress bar jumps; copy on hover (terminal copies only the `$` commands). Steps in `sap-flow-steps.ts`: real commands, real file paths (abapGit names for ABAP), max 9 lines. No breadcrumb row. |

## System-to-system diagrams (Animated Beam)

Source: Magic UI `animated-beam` (registry `magicui.design/r/animated-beam.json`),
layout ideas from ui-layouts.com's Animated Beam examples. Copy it into
`components/magicui/`.

- Nodes use the SAP product symbols in `public/icon/` (PNG or SVG that Ariff
  supplied). **Never redraw or recolour an SAP logo.** If a symbol is missing,
  use a neutral mono text node, not a homemade logo.
- Landing hero map (`SapDiagram`): systems connect to each other, not to one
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

Motion explains a change: what appeared, what switched, where you went. It never
decorates. Tokens in `app/globals.css`: `--ease-out` (cubic-bezier(0.22, 1, 0.36, 1)),
`--dur-fast` 150ms (hovers), `--dur-base` 280ms (page change, nav pill),
`--dur-slow` 520ms (entrances, theme reveal). Distances 8–16px. No bounce, no blur,
nothing loops except the hero map and the code window.

| Moment | How | Where |
| --- | --- | --- |
| Theme switch | View Transition: new theme revealed in a circle from the toggle | `ThemeToggle.tsx` |
| Page change | New page fades and lifts 8px; the first page of a visit skips it | `app/template.tsx`, `PageTransition.tsx`, `.page-enter` |
| Current page | One hairline pill slides between nav links (motion `layoutId`) | `Nav.tsx` |
| First load | Hero pieces enter in reading order, 70ms apart | `.enter` + `style={step(n)}` in `Hero.tsx` |
| Scroll | Section header and body rise 16px as they enter; CSS scroll-driven, done within 160px | `.reveal` in `Section.tsx` |
| Footer | Wordmark lifts into place | `.reveal-rise` |

- All of it sits inside `@media (prefers-reduced-motion: no-preference)` (motion
  components use `MotionConfig reducedMotion="user"`). With reduced motion the page
  is complete and static, and the theme swaps instantly.
- Browsers without View Transitions or scroll-driven animations get the same page,
  just without that animation. Never hide content behind JS to animate it in.
- Don't put `position: sticky`/`fixed` inside a `.reveal` block: the transform
  breaks them.
- New motion uses these tokens and patterns. Add a row here when you add one.

## Backgrounds

- Landing hero only: React Bits **Dot Grid** (`components/reactbits/DotGrid.tsx`,
  WebGL, dots react to the cursor), tinted per theme and faded with a mask, via
  `app/components/home/HeroDots.tsx`. Loaded client-side only; the CSS `.dot-field`
  shows while it loads. It listens on `window`, so its layer stays
  `pointer-events-none`.
- All other pages, especially lessons: **plain background.** Reading comes first.
- Respect `prefers-reduced-motion`: static dots, no animation.

## Icons

- UI icons: `lucide-react`.
- Social icons (GitHub, LinkedIn, X): `react-icons/fa6` via `app/components/SocialIcon.tsx`, never hand-drawn paths.
- SAP product symbols: only the files in `public/icon/`.
- Certification badges: only the files in `public/certs/`.

## Landing page

Order: hero, `TodayBoard`, `RunAbap`, `CaseFile`, `WhyNow`, labs, questions.

Each section has one job and one destination. Hero (the only "Get started"), the
HomeCrew case (why each technology exists), Why now (what changed and what it
means), Labs, FAQ (only questions a beginner can't answer from the rest of the
page). Don't add a section that links to /guides again, repeats another page's
content, or states the obvious ("it's free", "it's for beginners"): link to it.

## Banned

- Generic hero + three feature cards
- Terminal or code samples with made-up commands or output
- Stock gradients, gradient text, glow blobs, glassmorphism stacks
- Emoji in UI or headings
- Anything about Ariff on the landing page (no founder chip, bio, photo or contact links); that lives on /about only
- Lorem ipsum, placeholder or invented stats, fake testimonials, fake logos
- Decorative labels that say nothing ("FIG_000", fake version numbers)
- Dead links: anything unfinished uses `Upcoming`
- More than one primary button per screen

## Accessibility and mobile

- Mobile-first. Check 390px and 1440px. No horizontal scroll on any page.
- WCAG AA contrast: 4.5:1 for body text, 3:1 for large text. `--dim` is for
  labels only.
- Every interactive element is reachable by keyboard and shows
  `focus-visible:ring-2 ring-ring`.
- Images have real `alt` text; decorative layers are `aria-hidden`.
- Motion: everything that moves stops under `prefers-reduced-motion`.
- Tap targets at least 40px tall on mobile.

## Share images

Open Graph images are drawn by `lib/og.tsx` (1200x630, `next/og`) with the dark
tokens hard-coded, because `next/og` can't read CSS variables. Fonts come from
`assets/fonts/` (JetBrains Mono 400/800, Inter 400, OFL). Layout: brand line,
blue mono eyebrow, mono 800 title, Inter summary, footer rule. No SAP logos or
product symbols in share images.

- Site: `app/opengraph-image.tsx`
- Path: `app/guides/[track]/opengraph-image.tsx` ("Learning path · N lessons live")
- Lesson: `app/guides/[track]/[lesson]/opengraph-image.tsx` ("<Path> · Lesson NN")

Check a new image with `curl localhost:3000/<route>/opengraph-image -o og.png`.

## Progress

Lesson progress lives in the browser (`lib/progress.ts`, localStorage key
`fss-progress-v1`, `useSyncExternalStore`, synced across tabs). Components in
`app/components/progress/`: `MarkDone` (end of every lesson), `TrackProgress`
(path page: N of M, one segment per live lesson, Start/Continue button) and
`LessonNumber` (number becomes a green check when done). Done uses the `live`
token. When sign-in ships, the browser store is merged into the account.

