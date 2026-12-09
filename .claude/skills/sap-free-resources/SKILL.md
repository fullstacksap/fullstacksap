---
name: sap-free-resources
description: The allowed free SAP systems, courses and references for fullstacksap.com, and the rules for hands-on steps and external links. Read before writing any hands-on step, prerequisite or external link.
---

# Free SAP resources

Every hands-on step must work **without a company system and without paying.**
If it can't, the lesson says so plainly and gives the closest free alternative.

## Allowed sources

Use the `id` in a lesson's `tools` frontmatter.

### Systems you can actually use

| id | Source | Good for | Limits to state in the lesson |
| --- | --- | --- | --- |
| `btp-trial` | SAP BTP trial account (account.hanatrial.ondemand.com) | CAP, Cloud Foundry, destinations, Fiori deployment, SAP Build, Integration Suite trial | Time-limited and renewed in the cockpit; region choice is limited. TODO(verify) current duration and renewal rules. |
| `abap-trial` | ABAP environment trial on SAP BTP (set up from the BTP trial) | ABAP Cloud, CDS, RAP, released APIs, ADT in Eclipse | Shared system: other users' objects are visible, use your own package and prefix. No classic SAP GUI transactions. TODO(verify) current setup path. |
| `abap-docker` | SAP ABAP Cloud Developer Trial (Docker image, on-premise ABAP Platform) | Classic ABAP, SAP GUI, SE80/SE11/SE38, debugging | Needs a strong machine (TODO(verify) RAM and disk), large download, licence renewal. Mention as optional. |
| `is-trial` | SAP Integration Suite in the BTP trial | Cloud Integration iFlows, API Management basics | Trial capacity limits; some adapters need a backend you don't have. Use public test APIs. |
| `api-hub` | SAP Business Accelerator Hub (api.sap.com) | Exploring S/4HANA APIs, sandbox calls with an API key | Sandbox is read-only for most APIs. |
| `vscode` / `adt` | VS Code with SAP extensions; Eclipse with ABAP Development Tools (tools.hana.ondemand.com) | Local tooling for CAP / UI5 and for ABAP | Free downloads. |

### Learning and reference

| id | Source | Good for |
| --- | --- | --- |
| `sap-learning` | learning.sap.com free courses and learning journeys | Structured background reading; cert prep |
| `tutorials` | SAP Developer Center tutorials (developers.sap.com) | Step-by-step builds to link as "do this next" |
| `discovery-center` | SAP Discovery Center (discovery-center.cloud.sap) | Missions, service catalogue, what runs where |
| `community` | SAP Community (community.sap.com) | Answers to specific errors; blogs by SAP and practitioners |
| `sap-samples` | github.com/SAP-samples | Reference code to read and clone |
| `help` | SAP Help Portal (help.sap.com) | Official product docs |
| `cap-docs` | cap.cloud.sap | CAP reference |
| `ui5-sdk` | ui5.sap.com | UI5 API reference and samples |
| `fiori-guidelines` | SAP Fiori design guidelines (experience.sap.com/fiori-design-web) | UI patterns |

### Not freely available (say so, don't hide it)

- A real S/4HANA system with your company's data → use `abap-trial`, `abap-docker` or `api-hub` sandbox.
- SAP GUI against a customer system → `abap-docker` is the only free classic-GUI option.
- PI/PO → no free trial. Teach concepts, show screenshots, and point to Integration Suite trial for hands-on.
- SAP AI Core / generative AI hub → TODO(verify) current trial or free-tier availability. If none, teach with CAP + a public LLM API and say why.

## Link rules

1. **Order of preference:** SAP official (help.sap.com, learning.sap.com, developers.sap.com, sap.com) → SAP-samples on GitHub → SAP Community → other free sources.
2. **Never link** paywalled courses, pirated material, leaked documents, or SAP Notes that need an S-user as the only source. If an SAP Note is the authority, name it and give a free summary or official page alongside.
3. Link the **specific page**, not a homepage, and say what the reader will find there.
4. External links open in a new tab and are marked with ↗ (the MDX `a` component does this).
5. When a link's content is version-specific, note the version or date checked.

## Hands-on step template

```mdx
### 3. Create the destination

**Where:** BTP trial cockpit → your subaccount → Connectivity → Destinations
**Free?** Yes, on `btp-trial`.

1. Click **Create Destination**.
2. …

**You should see:** the destination listed with status "Connection to … established".
```

If a step can't be done for free:

```mdx
<Callout type="gotcha">
This step needs a company S/4HANA system. On the free trial, do this instead: …
</Callout>
```
