---
name: fullstacksap-design
description: Design system and component rules for fullstacksap.com. Read before touching any page, component, style, theme, icon, background or diagram.
---

# fullstacksap design

It should look like a design engineer with taste built it: **quiet everywhere, perfect in a few places.**
Ariff's references: rauno.me, Linear, easyui.site, amicro.dev, rareui.com, deep-ml.com.

Three rules decide almost everything:

1. **Grey everywhere. Blue only where something is alive:** the SAP letters when they're on, a message on its
   way, a done lesson, the reading bar. If nothing moves or changes there, it isn't blue.
2. **Show the working thing, not a picture of it.** The lab on the landing page is the lab. The board searches.
   The code runs. An illustration, an icon in a circle or a coloured card is a sign that something real is missing.
3. **Remove first.** Before you add a border, a background, a label or an icon, try the page without it.

On 29 December 2026 the site was a colourful 3D paper town. Ariff called it slop, and it was: the frame was
louder than the content. Don't go back there.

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

Colours are CSS variables in `app/globals.css`, mapped to Tailwind via `@theme inline`. Dark is the default.
Components read tokens, so both themes work by themselves. No hex values in components.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--background` | `#0b0b0c` | `#fcfcfb` | page |
| `--surface` | `#131315` | `#f3f3f2` | the ground a demo or a code block sits on. No border |
| `--card` | `#1a1a1d` | `#ffffff` | something you can use, on a surface |
| `--foreground` | `#ededee` | `#161618` | titles, links, the main button |
| `--muted-foreground` | `#a1a1a9` | `#5b5b63` | explanations |
| `--dim` | `#7e7e87` | `#6d6d75` | meta: dates, counts. The lightest grey allowed for text |
| `--signal` | `#2b8cff` | `#0070f2` | alive. See rule 1 |
| `--live`, `--warn`, `--destructive` | | | a status, on a word or a dot. Never on a background |

### Type

- **JetBrains Mono 500** for page titles, codes, dates and numbers in a column. That's the site's voice.
- **Inter** for everything else, 400 and 500. Nothing is bolder than 500, except `strong` in a lesson.

| Role | Size |
| --- | --- |
| Landing h1 | `clamp(32px, 3.4vw, 42px)` |
| Page h1 | `clamp(29px, 3.2vw, 40px)`, long titles smaller |
| Section title | 21px, title in ink and its intro in grey, as **one sentence** |
| Row title, card title | 15px, 500 |
| Text | 14.5 to 16px |
| Meta (`.label`) | 13px. Nothing smaller, except 12px on the system map |

Sizes don't make the order, colour and space do. No capitals with wide spacing, no label above a section title.

### Space and shape

- `.shell` is the one width (74rem). Everything shares its left edge.
- 96 to 144px between sections. Lists get a hairline between rows, not a card for each row.
- Radius: surface 16px, card in it 10px, button 9px, code 5px. An inner radius is smaller than the outer one.
- Depth is a slightly lighter grey. No shadows, except under the search dialog.

## Components

Reuse these. Build a new one only when none fits, and add it here.

| Component | Rules |
| --- | --- |
| `Section`, `PageHead` | Every section. The first one on a page gets `h1`. |
| `Glide` | Wrap a list whose rows are links with `data-row` and `.row`. One highlight glides between them, for the mouse and the keyboard. Rows have no hover style of their own. |
| `PathList`, `PathTicks` | Learning paths as rows, with one tick for each lesson. |
| `.btn` (`primaryButton`), `.btn-quiet` (`quietButton`) | Ink, and outlined. One ink button in a view. Both shrink to 97% when pressed. |
| `.surface` | The ground for a demo. |
| `kbd` | Shortcuts. Say Ctrl first: most SAP developers use Windows. |
| `Hero`, `SapMark`, `SystemMap` | The landing hero. See below. |
| `RunAbap`, `Bench`, `PathList`, `WhyNow`, `Faq` | The rest of the landing page, in this order. |
| `FlapBoard` | The departure board. Each letter has two halves and two leaves, and runs through a few letters first. Typing searches all tcodes. |
| `LabTile` | The iFlow lab on the landing page. A picture stands in until you're near it. |
| `Toc` | Contents beside a lesson or post. A mark slides along to where you are. |
| `CodeBlock`, `highlight()` | Code is coloured on the server with the `--code-*` tokens, the same as in the editor. |
| `Callout`, `Tcode` | In every MDX file without an import. Only the label has a colour. One callout per screen of text. |
| `Upcoming` | Something that isn't built yet: blurred, not clickable, labelled. Never a dead link. |
| `Workspace`, `CodeEditor`, `ChallengeList`, `Level` | Practice. Sets are worked out from language and topics. Difficulty is three small bars, not a colour. |
| `Quiz`, `TaskCard` | Exam practice. |
| `FilterList`, `Inline` | Long lists with search. One line with `code` and **bold** from a data file. |
| `BtpTrack`, `IflowLine` | The lab machines: white plastic. Only the message and the lamps have a colour. |
| `Nav`, `SearchDialog` | Seven links on desktop, a full-screen menu below 1024px. New page types go into `lib/search.ts`. |
| `createStore`, `useMounted` | Anything kept in the visitor's browser. Never read `localStorage` in a component. |

## The hero

"SAP" is a switch. Off, it's a line drawing. Press it and it becomes solid, a signal runs down the wire to S/4HANA, and
each system lights up when the signal arrives. After that, small packets travel along the lines.

- `system-map.ts` holds the systems, what travels between them, and two layouts (wide and narrow). Lines run at right
  angles with 9px corners. A dashed line is a migration.
- Point at a system, or tab to it: its lines and their labels stay, the rest steps back, and one sentence below says what it is.
- `Hero.tsx` measures the wire, because it joins two columns that move with the window. No wire on phones.
- `sap-letters.ts` is the geometry, shared with the share image.
- Use the SAP product symbols in `public/icon/` as they are, on their white tile. Never redraw or recolour one.

## Motion

Something moves because somebody did something. What moves by itself (packets, the board) moves only while you see it.
Tokens: `--ease-out`, `--dur-fast` 140ms, `--dur-base` 240ms, `--dur-slow` 480ms.

- Animate `transform`, `opacity` and `stroke-dashoffset`. Distances under 10px. No bounce, no blur, no scroll effects.
- Things that appear often (menus, hovers) are fast or don't animate at all.
- Under `prefers-reduced-motion` everything stops, and the page is complete without it.

## Icons and pictures

- `lucide-react`, 14 to 16px, for controls only. An icon next to a title is decoration: leave it out.
- Social icons: `react-icons/fa6` through `SocialIcon`. Certification badges: only `public/certs/`.
- `public/labs/` has a picture of each lab machine, made by `scripts/pictures/labs.py`.

## Banned

- Coloured cards or headers, gradients, glow, glass, 3D objects, emoji
- A hero with three feature cards under it. An icon in a rounded square above a title
- Titles over 42px. Font weights over 500
- Code samples with made-up commands or output, invented numbers, fake testimonials
- Anything about Ariff on the landing page. That's on /about and /team only
- Dead links: anything unfinished uses `Upcoming`

## Accessibility and phones

- Check 390px and 1440px in both themes. No page scrolls sideways.
- Text has a contrast of 4.5:1 or more.
- Everything works with the keyboard and shows a `--ring` when it has the focus.
- Touch targets are at least 40px high (`pointer-coarse:`).

## Share images

`lib/og.tsx` draws them (1200x630, `next/og`): near-black, one grey line, the title in JetBrains Mono, the logo.
`mark` adds the SAP letters, for the landing page only. Fonts are in `assets/fonts/`.
Check one with `curl localhost:3000/<route>/opengraph-image -o og.png`.

## Progress

Lesson progress lives in the browser (`lib/progress.ts`, localStorage key `fss-progress-v1`). `MarkDone` ends every
lesson, `TrackProgress` is in the header of a path, `LessonNumber` turns into a check, `PathTicks` counts on the lists.
Done is `--signal`. When sign-in ships, the browser store is merged into the account.
