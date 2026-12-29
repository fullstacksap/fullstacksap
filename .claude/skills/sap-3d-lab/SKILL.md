---
name: sap-3d-lab
description: How to build an interactive lab for fullstacksap.com as an isometric machine you can break (the anatomy drawing kit plus this site's lab flow). Read before creating or changing anything under app/labs or app/components/labs. Use together with fullstacksap-design, homecrew-case and sap-senior-voice.
---

# SAP 3D labs

A lab is one real SAP request turned into a machine. The reader breaks a part,
sees where the request stops, and learns what they'd check on a real system.
References: `/labs/btp-landscape` (a ball track with seven gates) and `/labs/iflow`
(a parcel line where the symptom often shows up somewhere else than the fault).

## The lab flow (every lab, in this order)

1. **Scenario.** One sentence: who does what, and which systems it crosses.
2. **Pieces.** 5 to 8 parts the request needs, in the order it meets them.
3. **Break one.** Every piece can be switched off, in the list and in the drawing.
4. **Symptom.** What the user or developer sees, and where it shows up. Described,
   not quoted: exact messages change between releases.
5. **Check.** The cockpit path, tcode or command, in the order you'd try them.
6. **Mystery fault.** Only the symptom is shown; the reader names the piece. The
   drawing must not give the answer away before the guess.

The data lives in one typed file (`btpLab.ts` and `iflowStations.ts`; the `Piece` type is in `BreakLab.tsx`: `id`, `name`, `role`,
`symptom`, `where`, `check[]`). Verify every check against SAP documentation.

## The drawing

Follow the **anatomy** skill (MIT, by Ryan): https://github.com/wheresryan22/anatomy.
Install it with `npx skills add wheresryan22/anatomy` and read its `SKILL.md` and
`references/craft.md` first. The parts that matter most here:

- **The object is the explanation.** Invent a real machine whose mechanism is the
  concept. No boxes with arrows, no floating plates. Write "what moves, and what that
  motion means" in one sentence before any geometry.
- **Parts list before geometry**, 40 parts or more, each one resting on another.
- Solid parts painted back to front, four shades, one accent. Here the accent is SAP
  blue and it is always **the request**.
- True behaviour only: the ball stops at the first broken piece, because the request does.

### Where this site differs from the anatomy skill

| Anatomy says | We do | Why |
| --- | --- | --- |
| At most one engraved label | Piece numbers and system names are engraved | They match the list beside the drawing |
| Idle tour loops | Runs once on screen, then on "Send request" or a change | Nothing loops on this site (`fullstacksap-design`) |
| One lit accent, no colour | White paper on a blue ground, a coral request, green passed, red stopped | Status is the subject, and the machine belongs to the town |

## When not to use 3D

Use it when the thing has places or order in space: layers, networks, gates, queues.
For a message with three fields, or a comparison, use a table or a `SystemFlow`.

## Files

| File | Job |
| --- | --- |
| `app/components/labs/BreakLab.tsx` | The lab flow below the drawing: list, symptom, checks, mystery fault. Shared by every lab. |
| `lib/anatomy/` | Vendored drawing kit (`iso-kit.mjs`, `lathe.mjs`, licence). Don't edit. |
| `app/components/labs/<lab>Track.mjs` | Geometry. Runs at build time; exports finished SVG and a few numbers. |
| `app/components/labs/<Lab>Track.tsx` | Client part: moves parts, reports state. No geometry code. |
| `app/components/labs/anatomy.css` | Kit classes and their paper colours, the same by day and by night. |
| `app/components/labs/<lab>Lab.ts` | Pieces, symptoms and checks. |

Import the geometry only from the server page and pass the result as a prop, so the kit
never ships to the browser.

## Before the PR

- [ ] Every piece broken once: the request stops in the right place, list and drawing agree
- [ ] Mystery fault shows nothing until the guess
- [ ] Moving parts pass in front of and behind the right things (screenshot mid-motion)
- [ ] Dark and light, 1440px and 390px, no sideways scroll, no console errors
- [ ] Everything the drawing does is also possible from the list with a keyboard
- [ ] `prefers-reduced-motion`: shows the end state, nothing moves
- [ ] A picture for its tile: `python3 scripts/sprites/labs.py http://localhost:3000`
- [ ] The page stays under about 150 KB compressed
