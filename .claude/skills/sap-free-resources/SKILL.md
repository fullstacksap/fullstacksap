---
name: sap-free-resources
description: The allowed free SAP systems, courses and references for fullstacksap.com, what is actually available right now, and the rules for hands-on steps and external links. Read before writing any hands-on step, prerequisite or external link.
---

# Free SAP resources

Every hands-on step must work **without a company system and without paying.**
If it can't, the lesson says so plainly and gives the closest free alternative.

## Status as of 2026-12-23 (re-check before each path launch)

The free landscape changed in late 2026. Lessons must not assume any SAP trial
is up.

| What | Status | Source checked |
| --- | --- | --- |
| **SAP BTP trial** (advanced, 90 days; log in at least once every 30 days or it can be deleted) | **Offline** since late Nov 2026. SAP's trial page and the "SAP trial environments current availability" community post say it's temporarily offline. On 10 Dec 2026 SAP said the trials return "as soon as possible in 2027", without a date, and that **existing trial accounts and content will not be restored**. | sap.com BTP trial page; SAP Community "Update on SAP Trial Environments" |
| **ABAP environment trial** (shared ABAP Cloud system, set up from the BTP trial with the "Prepare an Account for ABAP Trial" booster) | **Offline** with the BTP trial. It's the free ABAP option SAP itself recommends. | SAP Community; developers.sap.com |
| **ABAP Cloud Developer Trial** (Docker / Cloud Appliance Library, classic ABAP + SAP GUI) | **Discontinued 17 Nov 2026.** No downloads, no licence renewals, and SAP says it won't return. Don't link it, and don't point readers to unofficial re-uploads. | SAP Community "Discontinuation of the ABAP Cloud Developer Trial" |
| **SAP S/4HANA Cloud Public Edition basic trial** | Available. Shared tenant with demo data and guided tours, 14 or 30 days depending on the region page, extendable. No key-user, configuration or BTP integration. | sap.com S/4HANA trial page |
| **SAP Integration Suite basic trial** | **Offline.** SAP's trial page says the environment is temporarily offline, without a date (checked 23 Dec 2026). When it's back: a 30-day shared tenant with sample data, without admin and customising rights. | sap.com Integration Suite trial page |
| **Generative AI hub / SAP AI Core basic trial** | Offered on sap.com, with no outage notice on the page (checked 23 Dec 2026): 30-day basic trial with AI Launchpad workbooks. TODO(verify) that a new registration really works. | sap.com AI Core trial page |
| **SAP BTP free tier** | Exists, but only inside a productive Pay-As-You-Go or BTPEA account (a commercial contract). The ABAP environment free tier is limited to 90 days. Mention it, but don't make it a prerequisite. | sap.com BTP pricing; SAP Community |
| **SAP Event Mesh trial** | Retired. | SAP Community |

### How to teach with what's left

1. **Local first.** These run on your own laptop with no SAP account, and they are the default for hands-on:
   - **CAP** (Node.js): `npm i -g @sap/cds-dk`, `cds init`, `cds watch` with SQLite. The full CAP path works locally up to deployment.
   - **UI5 / Fiori elements**: UI5 tooling and Fiori tools in VS Code, running against a local CAP service or a mock server.
   - **ABAP language** (`local-abap`): the open-source `@abaplint/transpiler-cli` turns ABAP into JavaScript and runs it in Node.js, including ABAP SQL on SQLite and ABAP Unit. It's a community tool, not SAP. It covers the language, not SAP's tables, screens, RAP or the debugger. The ABAP basics path is built on it; say what a real system does differently.
2. **Basic trials for "look and click".** Use the S/4HANA Cloud Public Edition basic trial for navigation, Fiori launchpad and Order to Cash / Procure to Pay walk-throughs (SAP Basics lessons 03, 07, 08). Use the Integration Suite and generative AI hub basic trials for guided tours.
3. **BTP and ABAP environment trials when they return.** Write those steps in full, mark the lesson `status: upcoming` while the trial is down, and add a `gotcha` callout with the status date when it's live again.
4. **Screenshots + explanation** where no free system exists (classic SAP GUI, PI/PO, Cloud Connector to a real backend). Say plainly that it's read-only.
5. **API sandbox**: SAP Business Accelerator Hub (api.sap.com) lets you call S/4HANA APIs against SAP's sandbox with an API key from a free SAP account. TODO(verify) current sandbox terms.

## Tool ids (for the `tools` frontmatter)

| id | Source | Good for |
| --- | --- | --- |
| `local-cap` | CAP on your laptop (cap.cloud.sap) | CAP path, Fiori on CAP |
| `local-ui5` | UI5 tooling / SAP Fiori tools in VS Code | Fiori and UI5 path |
| `s4-trial` | S/4HANA Cloud Public Edition basic trial (sap.com) | Navigation, O2C, P2P walk-throughs |
| `btp-trial` | SAP BTP trial (account.hanatrial.ondemand.com) | BTP cockpit, CF deploys, destinations, SAP Build |
| `abap-trial` | ABAP environment trial on BTP | ABAP Cloud, CDS, RAP, ADT in Eclipse |
| `is-trial` | Integration Suite basic trial | Cloud Integration iFlows, API Management |
| `ai-trial` | Generative AI hub / AI Core basic trial | Prompting, orchestration, grounding |
| `api-hub` | SAP Business Accelerator Hub (api.sap.com) | Exploring and calling S/4HANA APIs |
| `adt` | Eclipse + ABAP Development Tools (tools.hana.ondemand.com) | ABAP development against `abap-trial` |
| `vscode` | VS Code + SAP extensions | CAP, UI5 |
| `local-abap` | Open-source ABAP transpiler on Node.js | The ABAP language, ABAP SQL, ABAP Unit |
| `local-node` | Node.js scripts and npm tools | Mappings, small checks |
| `local-python` | Python with `requests` and `pandas` | Reading OData, small reports |
| `local-java` | Java with the Groovy jars from Maven Central | Groovy scripts for Cloud Integration, tested with a stand-in `Message` class. Apache Camel routes |

## Learning and reference sources

| Source | Good for |
| --- | --- |
| learning.sap.com free courses and learning journeys | Background reading, cert preparation |
| SAP Developer Center tutorials (developers.sap.com) | Step-by-step builds to link as "do this next" |
| SAP Discovery Center (discovery-center.cloud.sap) | Missions, the service catalogue, what runs where |
| SAP Community (community.sap.com) | Specific errors; blogs from SAP and practitioners |
| github.com/SAP-samples | Reference code to read and clone |
| SAP Help Portal (help.sap.com) | Official product docs |
| cap.cloud.sap | CAP reference |
| ui5.sap.com | UI5 API reference and samples |
| SAP Fiori design guidelines (experience.sap.com/fiori-design-web) | UI patterns |

## Link rules

1. **Order of preference:** SAP official (help.sap.com, learning.sap.com, developers.sap.com, sap.com) → SAP-samples on GitHub → SAP Community → other free sources.
2. **Never link** paywalled courses, pirated material, leaked documents, unofficial copies of SAP software or images, or SAP Notes that need an S-user as the only source. If an SAP Note is the authority, name it and add a free official page alongside.
3. Link the **specific page**, not a homepage, and say what the reader will find there.
4. External links open in a new tab and are marked with ↗ (the MDX `a` component does this).
5. When a link's content is version-specific, note the version or date checked.

## Hands-on step template

```mdx
### 3. Run the service

**Where:** your terminal, in the project folder
**Free?** Yes, local (`local-cap`). No SAP account needed.

1. Run `cds watch`.
2. …

**You should see:** `[cds] - server listening on { url: 'http://localhost:4004' }`.
```

If a step can't be done for free right now:

```mdx
<Callout type="gotcha">
This step needs the BTP trial, which has been offline since November 2026. Until it's back, do this locally instead: …
</Callout>
```
