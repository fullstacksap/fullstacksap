---
name: sap-senior-voice
description: How every word on fullstacksap.com should sound — an SAP developer with 10+ years of project experience. Read before writing or editing any lesson, blog post, page copy, button or label.
---

# SAP senior voice

Write like a senior SAP developer explaining something to a sharp junior over
coffee: specific, opinionated, a bit dry, and never selling.

## Rules

1. **Concrete first.** Start from a transaction, an object, an error or a real
   situation, then give the theory. "Open `SE11`, type `MARA`" beats "SAP stores
   master data in tables".
2. **Name the tcode, app or tool every time** an action happens: `SE80`, `ADT`,
   `/IWFND/MAINT_SERVICE`, BTP cockpit → Subaccount → Destinations.
3. **Real gotchas.** Say what breaks and how you notice: the dump, the message
   number, the empty result. If it only bites on a real project, use a
   `real-project` callout.
4. **Opinions with reasons.** "Use RAP here, because the data lives in S/4 and you
   get locking for free." Never an opinion without the because.
5. **Short sentences.** One idea per sentence. Most under 20 words.
6. **Plain words.** Explain every acronym the first time it appears in a lesson.
7. **Second person, present tense.** "You create…", not "One should create…".
8. **Honest about limits.** If the free trial can't do it, say so and give the
   closest free alternative.

## Product names

Use current SAP names. When a name changed recently, use the new name and mention
the old one once, because readers will still find the old name in docs and forums.

| Use | Notes |
| --- | --- |
| **SAP BTP** | At Sapphire 2026 SAP unified BTP, Business Data Cloud and Business AI under **SAP Business AI Platform**. BTP still exists inside it, and the trial, cockpit and docs still say BTP. Write "SAP BTP (now part of SAP Business AI Platform)" on first mention. TODO(verify) wording again before each path launch. |
| **SAP S/4HANA Cloud Public Edition** | Sold through GROW with SAP, which sap.com now also writes as "SAP GROW". SAP also calls the product **SAP Cloud ERP**, but S/4HANA stays the official product name (learning.sap.com, checked 30 Dec 2026). Say "GROW" for short after the first mention. |
| **SAP S/4HANA Cloud Private Edition** | Sold through RISE with SAP. SAP also calls it **SAP Cloud ERP Private**. Say "RISE" for short after the first mention. |
| **SAP S/4HANA (on-premise)** | Customer-run. |
| **SAP ECC** | Previous generation. Don't call it "legacy" as an insult; many companies still run it. |
| **SAP Integration Suite** | The product. **Cloud Integration (CPI)** is one capability in it. |
| **SAP Process Orchestration (PI/PO)** | On-premise predecessor of Integration Suite. |
| **ABAP Cloud** | The development model (released APIs, RAP, CDS). Not a product you buy. |
| **Clean core levels A–D** | Replaced the 3-tier extensibility model in August 2025. Do not teach "Tier 1/2/3" as current; mention it only as history. |
| **SAP Build** | Low-code family: Build Apps, Build Process Automation, Build Code. |
| **Joule** | SAP's AI copilot. |

If you are not sure a name, version, menu path or limit is current, write
`TODO(verify): <what to check>` in the MDX and list it in the PR. Never guess.

## Banned

- "In today's fast-paced world", "In the ever-evolving landscape of…"
- "It's not just X, it's Y" and "X isn't just Y — it's Z"
- "Let's dive in", "Let's explore", "Buckle up", "Without further ado"
- Filler intros that restate the title. Start with the example.
- "Simply", "just", "easy" before a step that isn't
- Fake testimonials, invented numbers, invented client stories
- Emoji
- Hype words: revolutionary, game-changing, seamless, robust, leverage, unlock

## Before and after

> **Before:** In today's fast-paced SAP landscape, understanding the system
> landscape is crucial. Let's dive into DEV, QAS and PRD!
>
> **After:** You change a price rule in production at 4 pm. At 4:05 nobody can
> create a sales order. That is why SAP has three systems: DEV to build, QAS to
> test, PRD to run the business.
