# fullstacksap.com — agent guide

The project is called **fullstackSAP** (one word, "SAP" in capitals), never "Full Stack SAP".

**Always read the relevant skill in `.claude/skills/` before working.**

| You are about to… | Read first |
| --- | --- |
| Touch any UI, page, component or style | `fullstacksap-design` |
| Write or edit any words a visitor reads | `sap-senior-voice` |
| Write or restructure a lesson or learning path | `sap-lesson-author` + `sap-senior-voice` |
| Add a hands-on step or an external link | `sap-free-resources` |
| Write any example, sample data, scenario or exercise | `homecrew-case` |
| Build or change a lab | `sap-3d-lab` |
| Add a certification question or task | `CONTRIBUTING.md`, "Add a certification question". Never real exam content |
| Change trial status, events, offers or news | `content/now/now.json`: only from an official page, with its link, and set `checked` |
| Add a practice challenge | `CONTRIBUTING.md`, "Add a practice challenge", + `sap-senior-voice` |

## Mission

A free, open-source place where someone with **zero SAP background** learns SAP
development step by step, using **only free resources**: local tools (CAP, UI5), SAP BTP trial, the ABAP
environment trial, SAP Learning free courses, SAP Community, SAP Samples on GitHub
and the SAP Discovery Center. Trial availability changes: check the status table in
`sap-free-resources` first.

Two questions a reader should never have to ask:

1. "What do I learn next?" → every lesson ends with the next lesson, every path has a map.
2. "Where do I find this for free?" → every hands-on step names the free system or tool.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS 4 + shadcn/ui (Base UI primitives), tokens in `app/globals.css`
- MDX via `next-mdx-remote` + `gray-matter`, `remark-gfm`, `rehype-slug`
- Bun for installs and scripts
- Component sources: shadcn, Magic UI, React Bits (copied into the repo, Tailwind-based).
  **No MUI** and no second styling system.

## Folder structure

```
app/                     routes (App Router)
  page.tsx               landing
  guides/                curriculum index, /guides/[path], /guides/[path]/[lesson]
  practice/              challenges (/practice/[slug]) and the ABAP playground
  certifications/        exam practice, one page for each exam
  now/                   trial status, offers, events, changes (reads content/now/now.json)
  open-source/           directory of tools (content/open-source.json)
  reference/             tcodes, glossary, ABAP cheat sheet, IDoc status
  progress/              what the visitor has done, from their own browser
  sign-in/  privacy/     optional account that carries progress to other devices, and what it stores
  api/                   sign-in (Better Auth) and /api/progress; answers 404 or 401 while sign-in is off
  search-index.json/  llms.txt/   built from lib/search.ts and the content files
  labs/  about/  team/  support/   (team is not in the nav)
  components/            site components (Nav, Footer, Section, Panel, Spotlight, Glide, PathCards, FlapBoard, …)
  components/home/       landing-only pieces
engine/                  ABAP, OData and XPath for /practice; bundled to public/engine (not in git)
scripts/                 build-engine.ts, migrate.ts (tables for sign-in), test-practice.ts, test-merge.ts, pictures/ (photographs the lab machines)
components/ui/           shadcn primitives
components/magicui/      Magic UI components
components/reactbits/    the dots behind the hero (React Bits)
lib/                     content loaders and config
  anatomy/               vendored isometric drawing kit for labs (MIT; don't edit)
  guides.ts  blog.ts  tracks.ts  site.ts  mdx-components.tsx
content/
  guides/<path>/NN-<lesson>.mdx   lessons; NN sets the order
  reference/*.json                 the data behind /reference
  certifications/<code>.mdx        exam facts, tasks and questions
  practice/NNN-<slug>.mdx          challenges; `bun run test:practice` runs every solution
  blog/<slug>.mdx                  Ariff's posts (/blog, RSS at /blog/rss.xml)
public/
  brand/                 fullstackSAP logo: mark, app icon, wordmarks (see fullstacksap-design)
  icon/                  SAP product symbols supplied by Ariff (never redrawn)
  certs/                 certification badge images supplied by Ariff
  labs/                  pictures of the lab machines, made by scripts/pictures
assets/fonts/            fonts for generated share images (OFL)
.github/                 CI, issue and PR templates, CODEOWNERS
.claude/skills/          the six skills listed above
```

Contributor-facing docs: `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`,
`SECURITY.md`. Code is MIT (`LICENSE`), lessons are CC BY 4.0 (`content/LICENSE`).
When a rule here changes, update CONTRIBUTING.md too: humans read that one.

Lessons live in `content/guides/<path>/<NN>-<lesson>.mdx`. The `NN-` prefix is the
order inside the path. Paths are registered in `lib/tracks.ts`.

## Blog

Posts in `content/blog/` are written as Ariff, in the first person, with the
`sap-senior-voice` rules. "SAP this month" posts are dated the 1st and cover the
month before: they may only use what was public by their date, and every post
ends with a Sources list. Never invent experiences for Ariff (events attended,
projects, clients). A post dated in the future stays hidden until a build on or
after that date. Ariff reviews and merges blog PRs himself. Ariff followed SAP
TechEd 2026 virtually; that is the only event attendance a post may mention.

## Working rules

- Work on a branch and open a PR. Never push to `main`. Agents may merge their own PRs
  for guides, labs and code once CI passes. Blog PRs wait for Ariff to merge.
- Before every PR: `bun run typecheck`, `bun run lint`, `bun run test:content`, `bun run test:practice`,
  `bun run build` must pass (CI runs the same five).
  If Turbopack fails on `next/font/google`, delete `.next` and rebuild.
- Check changed pages at 1440px and 390px wide. No horizontal scroll.
- The site's address is `https://www.fullstacksap.com` (with www). It comes from `SITE_URL`; the other one redirects.
- Every page has exactly one `h1`: the first `Section` gets the `h1` prop.
- Every page exports metadata through `pageMetadata()` in `lib/seo.ts` (title,
  description, canonical, Open Graph, X card). A route with its own
  `opengraph-image.tsx` passes `ownImage: true`. Lessons and paths also render
  JSON-LD with `app/components/JsonLd.tsx`.
- Never invent facts about SAP or about Ariff. If unsure, leave a `TODO(verify): …`
  and say so in the PR.
- No client names and no internal code from real projects.
- Do not delete files in `public/` that Ariff supplied unless he asks.
- The site is for the community. Keep Ariff out of the landing page. On /about he gets
  one mention in "Origin", linking to /team (his card and bio), like The Odin Project.
  /about and /team have the same parts as The Odin Project's pages, in this site's look.
