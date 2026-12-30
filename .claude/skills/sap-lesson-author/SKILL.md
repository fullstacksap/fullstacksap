---
name: sap-lesson-author
description: Structure, frontmatter schema and learning-path order for fullstacksap.com lessons. Read before writing, splitting, reordering or reviewing any lesson or learning path. Use together with sap-senior-voice and sap-free-resources.
---

# SAP lesson author

A reader with zero SAP background follows one path, lesson by lesson, and never
wonders what comes next or where to get the system for free.

## Lesson order (every lesson, every time)

| # | Section (H2) | What goes in it |
| --- | --- | --- |
| 1 | **Goal** | One sentence: what you can do after this lesson. |
| 2 | **Prerequisites** | Links to earlier lessons and the free account or tool needed. "None" is fine. |
| 3 | **The idea** (ELI5) | A concrete example first (one order, one table, one message), then the concept. Use a `SystemFlow` only if a real flow is being explained. |
| 4 | **Hands-on** | Numbered steps on a **free** system only (see `sap-free-resources`). Each step names the tcode, app or menu path. Show the expected result. If the step needs a company system, say so and give the closest free alternative. |
| 5 | **Tcodes and tools** | Table: tcode / app / tool → what it is for → when you'll use it. |
| 6 | **Common mistakes** | 2–4 real mistakes: symptom → cause → fix. |
| 7 | **Check yourself** | Exactly 3 questions. Answers hidden in `<details>`. At least one asks the reader to predict what breaks. |
| 8 | **Next lesson** | One link and one line on why it comes next. |

Lessons are short: one idea, 5–15 minutes of reading plus the hands-on.
If a lesson needs two ideas, split it.

Concept-only lessons (for example in SAP Basics) may have no hands-on. They keep
every other section and say "No hands-on in this lesson; the next one has it."

## Frontmatter schema

```yaml
---
title: "DEV, QAS, PRD: why there are three of everything"
summary: "Where changes are built, tested and used, and what a client number means."  # one line, shown in lists
path: sap-basics            # must match a slug in lib/tracks.ts
level: 0                    # 0-5, see below
duration: 12                # minutes, reading + hands-on
prerequisites: [sap-basics/what-sap-is]   # path/lesson slugs
tools: [btp-trial]          # ids from sap-free-resources; [] for concept lessons
appliesTo: [public-cloud, private-cloud, on-premise]   # see below
lastVerified: 2026-12-09    # date you last ran the hands-on end to end
status: live                # live | upcoming
---
```

- The file name sets the order: `content/guides/<path>/NN-<slug>.mdx`.
- `status: upcoming` lessons need only `title`, `summary`, `path` and `status`.
  They render blurred in the path list and have no page.
- `lastVerified` is required for `live` lessons that have a hands-on.
- Unsure about a fact → `TODO(verify): …` in the body, listed in the PR.

### Levels

| Level | Reader can… |
| --- | --- |
| 0 | Explain what SAP is and find their way around |
| 1 | Follow a guided build on a trial system |
| 2 | Build a small thing alone from a description |
| 3 | Debug their own build and read others' code |
| 4 | Make design choices and explain the trade-offs |
| 5 | Lead the design on a real project |

## On-premise, RISE and GROW: how content is organised

Organise **by skill path, not by deployment.** About 80% of what a developer
learns (ABAP, CDS, RAP, CAP, Fiori, Integration Suite) is the same everywhere;
three parallel categories would triplicate it and leave each copy half-maintained.

Deployment differences are handled four ways:

1. **`appliesTo` on every lesson**, shown under the title. A path card shows an edition when at least half of the path's lessons name it (`getTrackEditions`), and visitors filter by it on /guides, so set it with care:
   - `public-cloud` — SAP S/4HANA Cloud Public Edition (GROW with SAP): ABAP Cloud only, released APIs, key-user and developer extensibility, no classic modifications.
   - `private-cloud` — SAP S/4HANA Cloud Private Edition (RISE with SAP): ABAP Cloud recommended, classic ABAP still possible and rated by clean core level.
   - `on-premise` — customer-run S/4HANA or ECC: everything is possible; clean core is your own discipline.
   - `btp` — side-by-side on SAP BTP; the same whichever ERP sits behind it.
2. **A "Where this differs" callout** inside a lesson when a step behaves differently by deployment.
3. **The `grow` path** holds only what exists in Public Edition and nowhere else: what's missing, key user tools, the two tenants, communication arrangements. Anything that also works elsewhere stays in its skill path.
4. **One SAP Basics lesson** that explains the three deployments and clean core levels A–D once, so later lessons can link to it instead of re-explaining.

## Learning paths (in order)

| # | Path slug | Path | Notes |
| --- | --- | --- | --- |
| 00 | `sap-basics` | SAP Basics | What SAP is, landscape, navigation, org structure, O2C/P2P, deployments. Concept-heavy, level 0. |
| 01 | `abap-basics` | ABAP basics | Syntax, internal tables, data dictionary, ABAP SQL, classes, unit tests, all with `local-abap`. |
| 02 | `abap-cloud` | ABAP Cloud: RAP and CDS | CDS views, behaviour definitions, OData services, clean core. |
| 03 | `cap` | CAP | Node.js CAP, local, from `cds init` to ready for production. |
| 04 | `fiori` | Fiori and UI5 | Fiori elements on the CAP service, then freestyle UI5, all with `local-cap`. |
| 05 | `integration-suite` | Integration Suite (CPI) | iFlows, XSLT (`local-node`), Groovy (`local-java`), error handling, monitoring, API Management. |
| 06 | `business-ai` | SAP Business AI | Landscape, then a CAP app against a local stand-in model (a word list, and the lessons say so). |
| 07 | `ai-at-work` | AI for SAP developers | Assistants, rules files, MCP servers, checking generated code, data rules, SAP's API policy. |

Electives (outside the main line, may be linked from it): `grow` (S/4HANA Public Edition), `pi-po` (for readers
supporting existing PI/PO landscapes) and `btp-admin` (accounts, entitlements,
destinations, Cloud Connector), and `beyond-sap` (tool comparison, Apache Camel, events, Python,
all local). TODO: Ariff to confirm.

Each path page shows a **PathMap**: the lessons as nodes, the reader's progress
from `LessonProgress`, and "Next: <lesson>" as the single primary action.

## Review checklist (before marking a lesson live)

- [ ] All 8 sections present, in order
- [ ] Every hands-on step done on a free system on the `lastVerified` date
- [ ] Every tcode / app / menu path written out
- [ ] Every external link passes `sap-free-resources`
- [ ] 3 check-yourself questions with hidden answers
- [ ] Next lesson linked; `prerequisites` match the links in section 2
- [ ] No `TODO(verify)` left, or the PR lists them and the lesson stays `upcoming`
