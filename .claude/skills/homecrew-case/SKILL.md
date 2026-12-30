---
name: homecrew-case
description: The one fictional company every fullstacksap.com lesson, lab and path uses (HomeCrew, a regional trade services company). Read before writing any example, sample data, scenario, CDS model or exercise.
---

# HomeCrew: the running case

Every path on the site follows **one fictional company**, so learners see how SAP
processes connect and what developers build around them. Don't use SAP's bookshop,
flights or bike samples, and don't invent a second company. Second case (later
only): luxury retail, see the end of this file.

HomeCrew is **fictional**. Never present it as real, never use a real company's
name for its customers or suppliers, and use `homecrew.example` for any URL or
email address in code and lessons, never a real domain.

## The company

**HomeCrew Sdn Bhd**: sells, installs and maintains building services across
Malaysia and Singapore. Imagined at a size where SAP makes sense:

- About 600 technicians plus subcontractors
- Three trades: **air-conditioning**, **plumbing**, **cleaning**
- Customers: **B2B contracts** (malls, hospitals, office towers, property managers) and **home customers**
- Sells products too (air-con units, water heaters, cleaning supplies), so it has a goods business as well as a services business
- Runs **SAP S/4HANA** for the core, **SAP Field Service Management** for dispatch, and **SAP BTP** for everything it builds itself

A small trade business would use simple job apps and an accounting tool. Say so if a
learner asks: HomeCrew runs SAP because of its scale and its contracts.

## Org structure (use these values in every example)

| Unit | Value | Meaning |
| --- | --- | --- |
| Client | `100` | Production client |
| Company code | `HC01` | HomeCrew Sdn Bhd, Malaysia, MYR |
| Company code | `HC02` | HomeCrew Pte Ltd, Singapore, SGD |
| Controlling area | `HC00` | One controlling area for both company codes |
| Plant | `HCKL` | Kuala Lumpur central warehouse and workshop |
| Plant | `HCPG` | Penang branch |
| Plant | `HCJB` | Johor Bahru branch |
| Plant | `HCSG` | Singapore branch |
| Storage location | `0001` | Main warehouse in a plant |
| Storage location | `V001`… | One per technician van (van stock) |
| Sales organisation | `HC10` / `HC20` | Malaysia / Singapore |
| Distribution channel | `10` B2B contracts, `20` home customers, `30` online booking | |
| Division | `10` air-con, `20` plumbing, `30` cleaning | |
| Purchasing organisation | `HC50` | Central purchasing |

## Master data (fictional, keep it consistent)

- **Customers (business partners):** `Seri Indah Mall Management`, `Bayu Specialist Hospital`, `Menara Teratai Office Tower`, `Puan Aisyah (home)`, `Mr Tan (home)`
- **Suppliers:** `CoolBreeze Manufacturing` (air-con units), `AquaFlo Pipes` (plumbing parts), `KilatClean Supplies` (chemicals), `Tukang Pro Services` (subcontractor)
- **Products:** `AC-15-INV` 1.5 HP inverter split unit, `WH-30` water heater, `PIPE-PVC-20` 20 mm PVC pipe, `CHEM-5L` cleaning solution 5 L
- **Services:** `SVC-AC-CLEAN` air-con chemical clean, `SVC-AC-INSTALL`, `SVC-PLUMB-CALLOUT` emergency plumbing call-out, `SVC-CLEAN-OFFICE` office cleaning per visit

## HomeCrew Clean (for GROW only)

HomeCrew bought a small office cleaning company, **HomeCrew Clean** (company code `HC03`, MYR). It had no SAP and
nothing old to keep, so it runs its own **S/4HANA Cloud Public Edition** (GROW). Use it in the `grow` path, and
wherever a lesson needs a Public Edition system. It delivers cleaning supplies to malls (its custom field is the
**loading bay slot**, `YY1_LoadingBay_SDH`), and office cleaning is booked through HomeCrew's booking app.

## The processes and what S/4HANA does with them

| Process | Business story | SAP standard |
| --- | --- | --- |
| **Order to Cash (goods)** | A mall orders 50 air-con units: delivered, invoiced, paid | Sales order → delivery → goods issue → billing → payment |
| **Order to Cash (service)** | Mr Tan books a leaking-pipe repair: quote, technician, invoice | Service order or service transaction → confirmation → billing |
| **Contracts and SLAs** | The hospital pays monthly; an emergency must be fixed in 4 hours | Service contracts |
| **Dispatch and field work** | The right technician, parts in the van, photos as proof | SAP Field Service Management |
| **Procure to Pay** | Buy units and parts, pay subcontractors | Requisition → PO → goods receipt → supplier invoice → payment |
| **Warranty recovery** | A unit fails in month 3: replace it, claim the cost from CoolBreeze | Returns, supplier claims |
| **Record to Report** | Was this job profitable? Which contracts lose money? | Accounting, controlling, profitability |

## The gaps HomeCrew builds on BTP (the CAP and Fiori work)

Each is a **side-by-side** extension (clean core level A): its own data in CAP, and
S/4HANA reached through released APIs, mocked locally.

| # | App | Process | CAP skills it teaches | Level |
| --- | --- | --- | --- | --- |
| 1 | **Booking and job tracking** for home customers | Service O2C | Entities, services, OData, handlers, validation | 1 |
| 2 | **Job checklist**: tasks, photos, parts used, customer sign-off | Field work | Compositions, draft, actions, status flow, Fiori elements | 2 |
| 3 | **Customer portal** for B2B: orders, deliveries, open jobs | Goods + service O2C | Remote S/4HANA APIs (Sales Order, Business Partner), `@restrict` with `where` | 2–3 |
| 4 | **SLA monitor**: contract response times, alerts before a breach | Contracts | Associations across apps, scheduled checks, events | 3 |
| 5 | **Subcontractor portal**: accept jobs, submit invoices | P2P | Roles per partner, file upload, outbox | 3 |
| 6 | **Warranty recovery** against suppliers | Returns + P2P | Linking documents across processes, events to S/4HANA | 3 |
| 7 | **Job profitability** dashboard | R2R | Aggregation, analytical annotations, performance | 3–4 |

Other paths reuse the same story:
- **Integration Suite:** FSM ↔ S/4HANA, payment gateway, WhatsApp notifications, supplier B2B
- **SAP Business AI:** read a customer's photo and text, classify the trade and urgency, route it
- **ABAP Cloud / RAP:** the same booking objects built inside S/4HANA instead of on BTP, as a comparison

## How a module is laid out

1. **The process lesson:** who does what, documents, tcodes or apps, one KPI, where it hurts
2. **The decision lesson:** standard S/4HANA, in-app extension or side-by-side? Use the clean core levels
3. **3–5 build lessons:** each one fixes one piece of the gap, verified on a free tool
4. **The production lesson:** roles, volumes, monitoring, what changes for real

## Second case (later only)

A luxury retail business (multi-brand boutiques, consignment, authentication,
after-sales repair) may become a second case for retail-specific topics. Don't use
it before the HomeCrew paths exist, and keep it just as fictional.
