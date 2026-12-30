# Contributing to fullstackSAP

Thanks for helping. Every fixed tcode and every new lesson makes the path a bit
easier for the next person who starts from zero.

This guide covers:

1. [What we're looking for](#what-were-looking-for)
2. [Ground rules](#ground-rules)
3. [Fix a mistake in a lesson](#fix-a-mistake-in-a-lesson) (5 minutes, no setup)
4. [Write a lesson](#write-a-lesson)
5. [Change the site](#change-the-site)
6. [Pull requests](#pull-requests)
7. [Using AI tools](#using-ai-tools)
8. [Licensing of your contribution](#licensing-of-your-contribution)

Questions that aren't bugs go to [Discussions](https://github.com/fullstacksap/fullstacksap/discussions).
Everyone here follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## What we're looking for

| Contribution | Where to start |
| --- | --- |
| A wrong tcode, menu path, name or link in a lesson | Edit the file on GitHub, or open a **Lesson mistake** issue |
| A free SAP trial went offline, came back or changed its limits | **Free SAP system changed** issue |
| A new lesson, or a lesson marked "Upcoming" | **Write or claim a lesson** issue, before you start writing |
| A bug, accessibility problem or layout issue on the site | **Site bug** issue |
| A wrong fact or broken link in a blog post | **Site bug** issue with the post URL. Posts are written by the maintainer, so we don't take new posts |
| A new feature or a bigger site change | A [Discussion](https://github.com/fullstacksap/fullstacksap/discussions) first, so nobody builds something that won't be merged |

New here? Look for [`good first issue`](https://github.com/fullstacksap/fullstacksap/issues?q=is%3Aopen+label%3A%22good+first+issue%22).

## Ground rules

These keep the project trustworthy. A pull request that breaks one won't be merged.

1. **Never invent SAP facts.** If you aren't sure a tcode, limit, menu path or product name is current, write `TODO(verify): <what to check>` and list it in the PR.
2. **Free systems only.** Every hands-on step must run on a free tool or trial listed in [`sap-free-resources`](.claude/skills/sap-free-resources/SKILL.md). No paid courses, no S-user-only SAP Notes as the only source.
3. **Nothing from real projects.** No client names, no code, screenshots or documents from your employer or a customer. Rewrite examples with the fictional HomeCrew case (`homecrew-case` skill), never a real company.
4. **No SAP software or copyrighted material.** Don't link or upload unofficial copies of SAP software, trial images, leaked docs or paid course content.
5. **Only images you have the right to share.** Your own screenshots of a trial system are fine.

## Fix a mistake in a lesson

You don't need to install anything.

1. Open the lesson on GitHub: `content/guides/<path>/NN-<lesson>.mdx`.
2. Click the pencil icon. GitHub forks the repo for you.
3. Make the change. Keep it small: one fix per pull request is easiest to review.
4. Say in the description **how you know** it's right: a link to SAP Help, a screenshot from a trial, the release you checked.
5. Click **Propose changes**, then **Create pull request**.

## Write a lesson

### 1. Claim it

Open a **Write or claim a lesson** issue with the path, the lesson and a short
outline. A maintainer replies and assigns it to you, so two people don't write
the same lesson. If you go quiet for three weeks, the lesson is freed up again.

### 2. Read the style guides

They're short, and reviews check against them:

- [`sap-lesson-author`](.claude/skills/sap-lesson-author/SKILL.md): the 8 sections, frontmatter, levels, path order
- [`sap-senior-voice`](.claude/skills/sap-senior-voice/SKILL.md): how the writing sounds, SAP product names, banned phrases
- [`sap-free-resources`](.claude/skills/sap-free-resources/SKILL.md): which free systems exist right now and the link rules
- [`homecrew-case`](.claude/skills/homecrew-case/SKILL.md): HomeCrew, the fictional company every example uses, with its org units and master data
- [`sap-3d-lab`](.claude/skills/sap-3d-lab/SKILL.md): how a lab works (break a piece, read the symptom, find the check) and how its machine is drawn

### 3. Create the file

Lessons live in `content/guides/<path>/NN-<lesson>.mdx`. `NN` is the order inside
the path. Upcoming lessons already have a file with `status: upcoming`, so you
usually fill in an existing file.

```yaml
---
title: "DEV, QAS, PRD: why there are three of everything"
summary: "One line a beginner understands, shown on cards and in search results."
path: sap-basics
status: upcoming            # set to live only after the hands-on works end to end
level: 0                    # 0-5, see sap-lesson-author
duration: 12                # minutes, reading + hands-on
prerequisites: [sap-basics/what-sap-is]
tools: [s4-trial]           # ids from sap-free-resources; [] for concept lessons
appliesTo: [public-cloud, private-cloud, on-premise]
lastVerified: 2026-12-09    # the date you last ran the hands-on
---
```

Every lesson has the same 8 sections, in this order: **Goal, Prerequisites, The
idea, Hands-on, Tcodes and tools, Common mistakes, Check yourself, Next lesson.**
One idea per lesson, 5–15 minutes. If it needs two ideas, split it.

In short, the voice is:

- Concrete first. Open with a tcode, an error or a real situation, then explain.
- Name the tcode, app or menu path for every action.
- Opinions only with a reason ("Use RAP here, because…").
- Short sentences, second person, present tense. Explain each acronym once.
- No hype words, no emoji, no "simply" or "just".

### 4. Check it

Run the site (see the [README](README.md#run-it-locally)) and open your lesson at
`http://localhost:3000/guides/<path>/<lesson>`. Then work through the review
checklist at the end of `sap-lesson-author`.

A lesson can be merged as `upcoming` with `TODO(verify)` notes. It goes `live`
once every hands-on step has been run on a free system on the `lastVerified` date.

## Add a practice challenge

One file for each challenge: `content/practice/NNN-<slug>.mdx`. Copy a neighbour and change it.

- **Frontmatter**: `title`, `engine` (`abap`, `odata` or `xpath`), `difficulty` (`easy`, `medium`, `hard`),
  `topics`, and `lesson` (`<path>/<lesson>`) if a lesson explains the idea.
- **Task** first, in plain words, about HomeCrew. Say what goes in and what must come out.
- **Code blocks**: `abap starter`, `abap solution` and `json tests`. Each test is ABAP that ends in `WRITE`, and
  the text it must print. OData and XPath need only a solution. XPath also needs one or more `xml <name>` documents.
- **Hints**, from vague to concrete. Then **Why it matters**: where this shows up in real work.
- Add a test that catches the mistake most people make, and say in the last part what that mistake is.

Run it: `bun run test:practice <slug>`. The solution must pass and the starter must fail. CI checks all of them.
Never copy a challenge from another site, a book or a course.

## Add a certification question

Questions, tasks and scenarios live in `content/certifications/<code>.mdx`. Copy the format of the ones that are there.

- **Write it yourself.** Never use a question from a real exam, from memory, or from a site that sells them. We remove those.
- One right answer and three wrong ones that a tired person could believe. Make them about the same length.
- The explanation says why, in one to three sentences, and helps the person who got it wrong.
- Exam facts (code, pass score, time, topics) come from SAP's own page. Put the link in `url`.

Check it: `bun run test:content`.

## Add a tcode, a term or an ABAP example

These are rows in `content/reference/*.json`. Say it in your own words and don't copy SAP's documentation.
Every "new" example in `abap-cheat-sheet.json` is run in CI, so it has to print something.
Check with `bun run test:content` and `bun run test:practice`.

## Add an event, an offer or a tool

- **Events, free offers, trial status, news**: `content/now/now.json`. Each entry needs a link to the official page.
  Events disappear by themselves when they're over. Add free community events first.
- **Open-source tools**: `content/open-source.json`. Say what it's for and when you'd use it, in your own words.
  It must have a licence and a commit in the last twelve months. Your own project is welcome. Say so in the pull request.

## Change the site

You need **Node.js 20.9+** and **Bun 1.x**.

```bash
git clone https://github.com/<you>/fullstacksap.git
cd fullstacksap
bun install
bun dev
```

The site needs no settings. Sign-in is off unless you fill in `.env.local`; `.env.example` says what goes in.
You only need it when you work on sign-in itself.

Read [`fullstacksap-design`](.claude/skills/fullstacksap-design/SKILL.md) before
touching UI. The short version:

- Colours are CSS variables in `app/globals.css`. Use tokens (`bg-card`, `text-muted-foreground`), never a hex value in a component.
- Tailwind + shadcn/ui only. No MUI and no second styling system.
- Check **dark and light** themes, at **1440px and 390px** wide, with no horizontal scroll.
- Every page exports metadata through `pageMetadata()` in `lib/seo.ts`.
- The frame is grey, and each area of SAP has one colour that always means the same (`lib/tones.ts`). Show the working thing, not a picture of it.
- Motion uses the tokens and patterns in the design skill's Motion section, and everything stops under `prefers-reduced-motion`.
- The name is **fullstackSAP** (one word, "SAP" in capitals). Logo files are in `public/brand/`.

## Pull requests

1. Branch from `main`. Name it after what it does: `lesson/sap-basics-02-system-landscape`, `fix/lesson-01-tcode`, `feat/path-map`.
2. Keep one change per pull request.
3. Run the checks. CI runs the same three, and they must pass:
   ```bash
   bun run typecheck
   bun run lint
   bun run build
   ```
4. Fill in the pull request template. For UI changes, add before/after screenshots at 1440px and 390px.
5. A maintainer reviews. Expect questions about sources. That's the job, not distrust.

Never push to `main` directly. Maintainers merge.

## Using AI tools

AI assistants are welcome. [`AGENTS.md`](AGENTS.md) and the skills in
`.claude/skills/` give tools like Claude Code, Codex and Cursor the same rules
written here.

You're responsible for what you submit:

- Run every hands-on step yourself. A lesson that was only generated, never run, will be sent back.
- Check every SAP fact against a source. Models confidently invent tcodes and menu paths.
- Say in the pull request which parts an AI wrote.

## Licensing of your contribution

By opening a pull request you agree that:

- code you contribute is released under the [MIT License](LICENSE), and
- lessons and other writing in `content/` are released under [CC BY 4.0](content/LICENSE).

You keep your copyright. You're credited on GitHub's [contributors page](https://github.com/fullstacksap/fullstacksap/graphs/contributors),
which the site's [Team page](https://fullstacksap.com/team) links to.
