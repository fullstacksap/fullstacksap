<div align="center">

<a href="https://www.fullstacksap.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/wordmark-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="public/brand/wordmark-light.svg">
    <img src="public/brand/wordmark-light.svg" alt="fullstackSAP" height="56">
  </picture>
</a>

**Free, open-source SAP guides for people starting from zero.**
What SAP is first, then ABAP, CAP, Fiori, integration and BTP, one lesson at a time.

[fullstacksap.com](https://fullstacksap.com) · [Start with lesson 01](https://www.fullstacksap.com/guides/sap-basics/what-sap-is) · [Contribute](CONTRIBUTING.md) · [Discussions](https://github.com/fullstacksap/fullstacksap/discussions)

[![CI](https://github.com/fullstacksap/fullstacksap/actions/workflows/ci.yml/badge.svg)](https://github.com/fullstacksap/fullstacksap/actions/workflows/ci.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-0070f2)](LICENSE)
[![Lessons: CC BY 4.0](https://img.shields.io/badge/lessons-CC%20BY%204.0-0070f2)](content/LICENSE)
[![Good first issues](https://img.shields.io/github/issues/fullstacksap/fullstacksap/good%20first%20issue?label=good%20first%20issues&color=34d399)](https://github.com/fullstacksap/fullstacksap/issues?q=is%3Aopen+label%3A%22good+first+issue%22)

<a href="https://www.fullstacksap.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-dark.png">
    <source media="(prefers-color-scheme: light)" srcset=".github/assets/hero-light.png">
    <img src=".github/assets/hero-dark.png" alt="Connecting the dots in SAP: the fullstackSAP hero with the learning path in order (SAP Basics, ABAP basics, ABAP Cloud, CAP, Fiori and UI5, Integration Suite, SAP Business AI, PI/PO, BTP administration) next to a map of how SAP systems connect, from SAP ECC and PI/PO on-premise to S/4HANA, CPI, CAP and Fiori on SAP BTP." width="860">
  </picture>
</a>

<a href="https://www.fullstacksap.com"><img src="assets/town-lit.webp" alt="The paper town on the landing page: every building is a part of the site" width="760"></a>

</div>

## Why this exists

Most SAP learning material assumes you already work at a company with an SAP
system, an S-user and a senior to ask. If you don't, you get scattered docs,
paid courses and forum threads from 2014.

fullstackSAP is one path through it:

- **Starts at zero.** Lesson 01 explains what SAP is before any tcode appears.
- **One lesson at a time.** Every lesson ends with the next one. You never ask "what now?".
- **Free systems only.** Every hands-on step names the free tool or trial it runs on. If nothing free can do it, the lesson says so.
- **Written by people who do the work.** Real tcodes, real errors, real gotchas. No marketing.

## Learning paths

| # | Path | What you learn |
| --- | --- | --- |
| 00 | [SAP Basics](https://www.fullstacksap.com/guides/sap-basics) | What SAP is, the system landscape, navigation, Order to Cash and Procure to Pay |
| 01 | [ABAP basics](https://www.fullstacksap.com/guides/abap-basics) | Syntax, internal tables, the data dictionary, ABAP SQL, classes and unit tests |
| 02 | [ABAP Cloud: RAP and CDS](https://www.fullstacksap.com/guides/abap-cloud) | Clean core, CDS view entities, business objects and services |
| 03 | [CAP](https://www.fullstacksap.com/guides/cap) | Node.js services from `cds init` to ready for production |
| 04 | [Fiori and UI5](https://www.fullstacksap.com/guides/fiori) | Fiori elements for the dispatcher, then freestyle UI5 for the customer |
| 05 | [Integration Suite](https://www.fullstacksap.com/guides/integration-suite) | iFlows, XSLT and Groovy, error handling, monitoring, API Management |
| 06 | [SAP Business AI](https://www.fullstacksap.com/guides/business-ai) | Joule and the generative AI hub, and a CAP app that calls a model safely |
| 07 | [AI for SAP developers](https://www.fullstacksap.com/guides/ai-at-work) | Assistants, MCP servers, checking what they write, what you may not paste, SAP's API policy |
| — | Electives | [PI/PO](https://www.fullstacksap.com/guides/pi-po) for existing landscapes, [BTP administration](https://www.fullstacksap.com/guides/btp-admin), [Beyond SAP](https://www.fullstacksap.com/guides/beyond-sap): Apache Camel, events and Python |

All eleven paths are open. A few lessons need a real SAP system and wait as `upcoming` until SAP's trials are back.
The site shows which ones. The code for the lessons is in [homecrew](https://github.com/fullstacksap/homecrew).

## More than lessons

| Page | What it's for |
| --- | --- |
| [Practice](https://www.fullstacksap.com/practice) | 48 challenges in ABAP, OData and XPath, and an ABAP playground. All of it runs in the browser |
| [Certifications](https://www.fullstacksap.com/certifications) | Tasks, scenarios and original questions for SAP's practical exams |
| [Labs](https://www.fullstacksap.com/labs) | Models of SAP landscapes that you can break |
| [Reference](https://www.fullstacksap.com/reference) | Transaction codes, a glossary, old and new ABAP, IDoc status codes |
| [Open source](https://www.fullstacksap.com/open-source) | Tools by SAP and the community, with licence and last change |
| [Right now](https://www.fullstacksap.com/now) | Trial status, free offers, events, and what changed |

## The free SAP landscape, honestly

Checked on 23 Dec 2026. Free SAP access changed a lot in late 2026:

| System | Status |
| --- | --- |
| SAP BTP trial, ABAP environment trial | Offline since late Nov 2026. SAP says 2027, no date; old accounts and content are not restored |
| ABAP Cloud Developer Trial (Docker) | Discontinued on 17 Nov 2026 |
| S/4HANA Cloud Public Edition basic trial | Available |
| Integration Suite basic trial | Offline. SAP's trial page says temporarily, no date |
| Generative AI hub basic trial | Offered on sap.com; we haven't tried to register since the outage |

So the lessons are **local first**: CAP, UI5 and the ABAP language run on
your laptop with no SAP account. The basic trials are optional extras. Steps
that need the BTP or ABAP trial wait as `upcoming` until someone can run them.
The full table lives in [`sap-free-resources`](.claude/skills/sap-free-resources/SKILL.md).
If you notice a change, [tell us](https://github.com/fullstacksap/fullstacksap/issues/new/choose).

## Run it locally

You need **Node.js 20.9+** and **[Bun](https://bun.sh) 1.x**.

```bash
git clone https://github.com/fullstacksap/fullstacksap.git
cd fullstacksap
bun install
bun dev            # http://localhost:3000
```

Before opening a pull request:

```bash
bun run typecheck
bun run lint
bun run test:content
bun run test:practice
bun run build
```

There's nothing to configure and there are no secrets.

## How the repo is laid out

```
content/guides/<path>/NN-<lesson>.mdx   the lessons (NN = order in the path)
content/practice/NNN-<slug>.mdx         challenges that run in the browser
engine/                                 runs ABAP, OData queries and XPath (see below)
lib/tracks.ts                           the list of learning paths
app/                                    Next.js routes and site components
components/ui/                          shadcn/ui primitives
app/components/town/                    the 3D paper town on the landing page
scripts/sprites/                        draws the paper objects in public/town/
.claude/skills/                         the style guides (voice, lessons, design, free resources)
```

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4,
shadcn/ui, MDX, Bun.

## How the practice arena works

`/practice` runs real ABAP in the browser. [abaplint](https://github.com/abaplint/abaplint) checks the syntax, its
[transpiler](https://github.com/abaplint/transpiler) turns the code into JavaScript, and ABAP SQL runs against SQLite.
All of it happens in a web worker, so nothing a visitor writes leaves their computer. `scripts/build-engine.ts`
bundles it into `public/engine/` before `dev` and `build`.

## Contributing

You don't need to know React to help. The most useful contributions are:

1. **Fix a mistake in a lesson.** A wrong tcode or an outdated menu path. Click the pencil on GitHub and open a pull request.
2. **Write a lesson.** Pick an upcoming one and claim it in an issue first.
3. **Report a trial change.** If a free SAP system goes up or down, open a "Free SAP system changed" issue.
4. **Improve the site.** Bugs, accessibility, performance.

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the details, and
[look for `good first issue`](https://github.com/fullstacksap/fullstacksap/issues?q=is%3Aopen+label%3A%22good+first+issue%22)
if you want a small first step. Questions go to
[Discussions](https://github.com/fullstacksap/fullstacksap/discussions).

### Using an AI assistant

[`AGENTS.md`](AGENTS.md) and the skills in [`.claude/skills/`](.claude/skills)
are written for AI coding assistants (Claude Code, Codex, Cursor and others),
but they are the same rules humans follow. AI help is fine. You are still
responsible for running every hands-on step yourself.

## License

- **Code** (everything outside `content/`): [MIT](LICENSE)
- **Lessons and writing** in `content/`: [CC BY 4.0](content/LICENSE). Reuse them anywhere, including commercially, as long as you credit fullstackSAP and link back.

Not covered by either licence:

- SAP, S/4HANA, SAP BTP, ABAP, Fiori and the other SAP product names, logos and product symbols (`public/icon/`) and certification badges (`public/certs/`) are trademarks of SAP SE. fullstackSAP is an independent community project and is **not affiliated with, endorsed by or sponsored by SAP SE**.
- Photos of people (`public/ariff*.jpg`).

## Credits

The About and Team pages follow the layout of [The Odin Project](https://www.theodinproject.com),
whose community-first approach this project tries to copy. UI pieces come from
[shadcn/ui](https://ui.shadcn.com) and [Magic UI](https://magicui.design). The paper
town is drawn with [three.js](https://threejs.org), headlines are set in
[Bricolage Grotesque](https://github.com/ateliertriay/bricolage). The code window uses
[shiki-magic-move](https://github.com/shikijs/shiki-magic-move).

Started by [Ariff Azman](https://www.fullstacksap.com/team), maintained with
[everyone who contributes](https://github.com/fullstacksap/fullstacksap/graphs/contributors).
