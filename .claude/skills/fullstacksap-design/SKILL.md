---
name: fullstacksap-design
description: Design system and component rules for fullstacksap.com. Read before touching any page, component, style, theme, icon, background or diagram.
---

# fullstacksap design

It should look like a design engineer with taste built it: **rich, but calm.** Cards, colour and moving things,
with a strict rule behind each one. Ariff's references: rauno.me, Linear, easyui.site, amicro.dev, rareui.com, deep-ml.com.

Three rules decide almost everything:

1. **A colour always means the same thing.** The frame is grey. Each area of SAP has one colour, and it's the same
   on the map, a path, a challenge and an exam (`lib/tones.ts`):
   blue = the ERP and the platform, violet = ABAP, teal = apps, rose = screens, cyan = integration, amber = AI.
   Green, amber and red on a word are a status or a level. A colour that says nothing goes.
2. **Show the working thing, not a picture of it.** The lab on the landing page is the lab. The board searches.
   The code runs.
3. **Colour is small.** A line, a chip, an icon, a number, a breath in a corner. Never a whole card or a header.

Two versions were too far, in December 2026. The colourful 3D paper town was slop: the frame was louder than the
content. The grey one after it was too minimal. This is the middle, and it's where Ariff wants it.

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
| `--surface` | `#111114` | `#f6f6f5` | the ground a demo or a code block sits on |
| `--card` | `#17171b` | `#ffffff` | a panel, or something you can use |
| `--foreground` | `#ededee` | `#161618` | titles, links |
| `--muted-foreground` | `#a1a1a9` | `#5b5b63` | explanations |
| `--dim` | `#7e7e87` | `#6d6d75` | meta: dates, counts. The lightest grey allowed for text |
| `--primary` | `#0070f2` | `#0064d9` | the main button |
| `--signal` | `#2b8cff` | `#0070f2` | the SAP letters, the reading bar, a progress segment |
| `--blue` `--cyan` `--teal` `--violet` `--amber` `--rose` | | | the six areas. Set `data-tone="violet"` on an element, then use `text-tone`, `bg-tone/12` |
| `--live`, `--warn`, `--destructive` | | | a status, on a word or a dot. Never on a background |

### Type

- **JetBrains Mono 500** for page titles, codes, dates and numbers in a column. That's the site's voice.
- **Inter** for everything else, 400 and 500. Nothing is bolder than 500, except the landing h1, the rotating words and `strong` in a lesson.

| Role | Size |
| --- | --- |
| Landing h1 (`HeroHeadline`) | JetBrains Mono **800**, as big as its column allows, up to 72px. The one exception to the rules on size and weight |
| Page h1 | `clamp(29px, 3.2vw, 40px)`, long titles smaller |
| Section title (`.title`) | JetBrains Mono, `clamp(23px, 2.5vw, 31px)`, its intro below it at 16px |
| Row title, card title | 15 to 16px, 500 |
| Text | 14.5 to 16px |
| Meta (`.label`) | 13px. Nothing smaller, except 12px on the system map |

Sizes don't make the order, colour and space do. No capitals with wide spacing, no label above a section title.

### Space and shape

- `.shell` is the one width (80rem). Everything shares its left edge.
- 96 to 128px between sections, 16px between cards. A long list is one panel with hairlines, not a card for each row.
- Radius: surface 16px, card in it 10px, button 9px, code 5px. An inner radius is smaller than the outer one.
- Depth is a line of light on the top edge (`--sheen`) and one soft shadow (`--shade`). `.panel` has both.

## Components

Reuse these. Build a new one only when none fits, and add it here.

| Component | Rules |
| --- | --- |
| `Section`, `PageHead` | Every section. The first one on a page gets `h1`. |
| `Glide` | Wrap a list whose rows are links with `data-row` and `.row`. One highlight glides between them, for the mouse and the keyboard. Rows have no hover style of their own. |
| `Panel`, `.panel`, `.panel-head` | A card with a title bar: icon and name on the left, one fact on the right. |
| `Spotlight` + `.lit` | A group of cards that share one light under the pointer, each in its own colour. |
| `.tint`, `.chip`, `.tile` | A breath of colour in the corner of a card, a small label, a square for an icon. |
| `PathCards`, `TrackIcon`, `PathTicks` | Learning paths as cards, with the product's symbol and one tick for each lesson. |
| `Editions`, `EditionChoice`, `EditionScope` | On-premise, RISE, GROW. Always these three names in this order. The choice is kept in the browser and shared by the map and /guides. The map starts with RISE, /guides with all paths. What doesn't fit steps back to 38%, and comes forward under the pointer. |
| `Choice` | One of a few, side by side: filters, the edition. |
| `.btn` (`primaryButton`), `.btn-quiet` (`quietButton`) | Blue, and white or grey. One blue button in a view. Both shrink to 97% when pressed. |
| `.surface` | The ground for a demo. |
| `kbd` | Shortcuts. Say Ctrl first: most SAP developers use Windows. |
| `Hero`, `SapMark`, `SystemMap`, `CodeWindow`, `HeroDots` | The landing hero. See below. |
| `TodayBoard`, `RunAbap`, `CaseList`, `Bench`, `WhyNow`, `Faq` | The rest of the landing page, in this order. |
| `FlapBoard` | The departure board. Each letter has two halves and two leaves, and runs through a few letters first. Typing searches all tcodes. |
| `LabTile` | The iFlow lab on the landing page. A picture stands in until you're near it. |
| `Toc` | Contents beside a lesson or post. A mark slides along to where you are. |
| `CodeBlock`, `highlight()` | Code is coloured on the server with the `--code-*` tokens, the same as in the editor. |
| `Callout`, `Tcode` | In every MDX file without an import. Only the label has a colour. One callout per screen of text. |
| `Upcoming` | Something that isn't built yet: blurred, not clickable, labelled. Never a dead link. |
| `Workspace`, `CodeEditor`, `ChallengeList`, `Level` | Practice. Six sets on top (worked out from language and topics), one table below. Easy is green, medium amber, hard red, with three bars and the word. |
| `Quiz`, `TaskCard` | Exam practice. |
| `FilterList`, `Inline` | Long lists with search. One line with `code` and **bold** from a data file. |
| `BtpTrack`, `IflowLine` | The lab machines: white plastic. Only the message and the lamps have a colour. |
| `Nav`, `SearchDialog` | Seven links on desktop, a full-screen menu below 1024px. New page types go into `lib/search.ts`. |
| `createStore`, `useMounted` | Anything kept in the visitor's browser. Never read `localStorage` in a component. |

## The hero

"SAP" is a switch, and it's Ariff's original mark from October 2026. Don't redesign it. Off, it's a blueprint with a
hatch and two dashed guides. Press it: it sinks in, lights up like a lamp, throws a ring of sparks and clicks
(`public/sounds/`, one sound for on and one for off). The map comes on from S/4HANA outwards.
No line joins the letters and the map: Ariff removed it.

- The two pills, "Get started" and "Star on GitHub", are Ariff's originals. They're the only round buttons on the site: keep them.
- `HeroHeadline` draws the outline of "Connecting the dots in" in blue, letter by letter, then fills it. CSS only. Ariff wants it: keep it.
- `RotatingPaths` ends the intro with what you learn, on a blue block. CSS moves the letters: a script did it before, and it kept the processor busy. The list is Ariff's, in SAP's own terms.
- `system-map.ts` holds what works in each edition: On-premise, RISE (the default) and GROW. **A tool that works
  somewhere must be on that map.** The first version showed only the typical tools, and Ariff rightly read it as
  "RISE can't use SAP GUI". On-premise and RISE have the same tools, GROW has only the newer ones.
- A dashed box is the older tool for a job (SAP GUI, classic ABAP, PI/PO). The word on a line is the job.
- On-premise starts without BTP, because it isn't part of it. "Add SAP BTP" connects it, and the word is **Hybrid**. Hybrid is not a fourth edition.
- Boxes are centred by the layout (`.system-spot`), never with a transform, and stay solid when they step back. Both kept the map from looking blurred. The wide map is drawn at 640px, one to one.
- `DRAWN` in `SystemMap.tsx` says which part of a symbol's file has the drawing. The files stay as they are.
- The key on the BTP box is OAuth: not a tool, but how a caller gets in. It lights every line that needs a token.
- The blue frame is what SAP runs. On-premise it's only BTP. With RISE and GROW it grows over the ERP. That's the difference the map is about.
- Between the ERP and BTP stands the door: the Cloud Connector, or released APIs in GROW.
- A line has the colour of the system it leads to. Point at a system, or tab to it: the rest steps back, and one sentence below says what it does.
- `CodeWindow` types HomeCrew's booking app, from `cf login` to a RAP validation (`sap-flow-steps.ts`). Every command must be real.
- `HeroDots` is React Bits' Dot Grid. It stops drawing when nothing moves and when it's off the screen.
- `sap-letters.ts` is the geometry, shared with the share image.
- Use the SAP product symbols in `public/icon/` as they are, on their white tile. Never redraw or recolour one.

## Motion

Something moves because somebody did something. What moves by itself (packets, the board) moves only while you see it.
Tokens: `--ease-out`, `--dur-fast` 140ms, `--dur-base` 240ms, `--dur-slow` 480ms.

- Animate `transform`, `opacity` and `stroke-dashoffset`. Distances under 10px. No bounce, no blur, no scroll effects.
- Things that appear often (menus, hovers) are fast or don't animate at all.
- Under `prefers-reduced-motion` everything stops, and the page is complete without it.

## Icons and pictures

- `lucide-react`, 14 to 18px: controls, the title bar of a panel, and the sets on /practice.
- Social icons: `react-icons/fa6` through `SocialIcon`. Certification badges: only `public/certs/`.
- `public/labs/` has a picture of each lab machine, made by `scripts/pictures/labs.py`.

## Banned

- Cards or headers filled with colour, rainbow gradients, glass, 3D toys, emoji
- Capitals with wide spacing, offset shadows, thick borders
- Titles over 44px and font weights over 500, except the landing h1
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
Done is the colour of the path. Sign-in is optional (`lib/sign-in.ts` says when it's on). `lib/account.ts` keeps the stores in step with the account in the background; components only ever read the stores. A new store that should travel goes into `STORES` and `clean()` in `lib/merge.ts`, and into `/privacy`.
