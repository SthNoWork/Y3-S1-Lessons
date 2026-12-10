# IT Project Management — Course Overview

> **What IT Project Management Means (PMBOK Guide 7th ed., Ch. 1):**
> A **project** is *"a temporary endeavour undertaken to create a unique product, service or result."* **Project management** applies knowledge, skills, tools, and techniques to project activities to meet project objectives and deliver intended value and outcomes.

---

## 6 Core Ideas Behind the Course

1. **Project vs Operations, Programmes & Portfolios:** Projects end and create something unique; **operations** are ongoing and repetitive; **programmes** coordinate related projects for shared benefits; **portfolios** align projects, programmes, and operations with strategic objectives.
2. **Why IT Projects Fail & Ethics:** Software's four essential difficulties (Brooks: *complexity, conformity, changeability, invisibility*) make *"90% done"* deceptive. Most IT failures are management failures (requirements, sponsorship, testing, cut-over). PMs integrate under the **PMI Talent Triangle** and four ethics values (**Responsibility, Respect, Fairness, Honesty**).
3. **Process Groups, Knowledge Areas & Governance:** Five process groups (**Initiating, Planning, Executing, Monitoring & Controlling, Closing**) interact in every phase (`Monitoring & Controlling` runs start to finish). Organisational structures (**Functional → Matrix → Projectised**) and **PMOs** (**Supportive, Controlling, Directive**) shape PM authority.
4. **Business Case & Project Charter:** The **business case** proves financial/strategic value (payback period); the **project charter** (1–3 pages, issued by the **sponsor**) formally authorises the project, names the PM + authority, and fixes measurable SMART success criteria.
5. **The Triple Constraint & Agile Inversion:** Balance **Scope, Time, Cost** with **Quality** in the centre (never a silent buffer). Control **scope creep** and **gold plating** via a **change log** (`swap, pay, defer`), **MoSCoW** (`Must ≤ 60%`), **weighted scoring**, **crashing vs fast-tracking**, and **constraints vs assumptions**. Adaptive (agile) fixes **time + cost** and flexes **scope**.
6. **Life Cycles, Methodologies & Closure:** Match **Predictive** (Waterfall/V-model), **Iterative** (Spiral/RUP), **Incremental**, **Agile** (Scrum, Kanban/Little's Law, XP, DevOps), or **Hybrid** (predictive gates + sprints, `PRINCE2` *manage by exception*) to stability and uncertainty, closing with acceptance, hand-over, and actionable **lessons learned**.

---

## Chapter Map

| Week / Ch | Title | Exam Scope | Slides |
|---|---|---|---|
| **Ch. 01** | Introduction to Project Management | **Midterm** | [w01-chapter.html](Slides/w01-chapter.html) (26) |
| **Ch. 02** | The Triple Constraint (Scope, Time, Cost) | **Midterm** | [w02-chapter.html](Slides/w02-chapter.html) (27) |
| **Ch. 03** | The Project Life Cycle and Methodology | **Midterm** | [w03-chapter.html](Slides/w03-chapter.html) (27) |

---

## Recurring Case Study: Realtime Quiz Platform

- **Product:** Classroom live-quiz web app (Spring Boot 4.1, WebSocket/STOMP, PostgreSQL, Bootstrap 5).
- **Roles:** Sponsor = Head of IT; PM = supervising lecturer; Team = 4 students.
- **Constraints:** `14-week` semester (start `2026-09-29`), pilot with `50` students in Week 14 (`0` blocking defects, `≤ 500 ms` p95 latency, `≥ 80%` coverage), `490 h` (`Ch 1`: `4×14×8 = 448 h` + PM `42 h`) / `560 h` (`Ch 2`: `504 h` planned + `56 h` contingency), cash cap `200 USD` (`4×25` VPS + `15` domain + `60` tools + `25` reserve).
- **Hybrid Life Cycle:** Predictive W1–3 (`G1` plan approved) → 4 two-week sprints W4–11 (`G2` MVP W7, `G3` RC W11) → Hardening & Pilot W12–14 (`G4` acceptance & closure).

---

## Exam Math & Formula Cheat Sheet

| Formula | Equation | Meaning / Exam Trap |
|---|---|---|
| **Payback Period** | $$\text{Payback} = \frac{\text{One-off Cost}}{\text{Annual Benefit} - \text{Annual Operating Cost}}$$ | Include *all* savings + avoided fees, minus recurring hosting/maintenance. |
| **Weighted Score** | $$\text{Score} = \sum (\text{weight}_i \times \text{score}_i)$$ | Divide by `100` if asked on a `1–5` scale; agree on weights *before* scoring. |
| **Crash Cost per Day** | $$\text{Cost/Day} = \frac{\text{Crash Cost} - \text{Normal Cost}}{\text{Normal Days} - \text{Crashed Days}}$$ | Crash cheapest slope on the **critical path** first; re-check path after each step. |
| **Variance %** | $$\text{Variance \%} = \frac{\text{Actual} - \text{Baseline}}{\text{Baseline}} \times 100$$ | Positive effort % = over plan (e.g., `(460-400)/400 = +15%`). |
| **Remaining Sprints** | $$\text{Sprints} = \frac{\text{Remaining Points}}{\text{Average Velocity}}$$ | Multiply sprints × sprint weeks when asked for total **weeks**. |
| **Little's Law (Kanban)** | $$\text{Lead Time} = \frac{\text{WIP}}{\text{Throughput}}$$ | Limiting WIP reduces wait time without changing team speed. |
| **Burndown Daily Rate** | $$\text{Needed Rate} = \frac{\text{Remaining Points}}{\text{Remaining Days}}$$ | Compare against ideal rate (`Total Points / Sprint Days`). |

---

## Technical Vocabulary Decoder

| Term | Plain Definition |
|---|---|
| **Project vs Operation** | Project = temporary endeavour with a unique result; Operation = ongoing, repetitive work (helpdesk, nightly backups). |
| **Programme vs Portfolio** | Programme = related projects managed together for shared benefits; Portfolio = all projects/programmes/operations grouped for strategic funding. |
| **Brooks's 4 Difficulties** | *Complexity, conformity, changeability, invisibility*—why software hides incomplete work (`"90% done"` syndrome). |
| **PMI Talent Triangle** | *Ways of working* (technical PM), *Power skills* (leadership/communication), *Business acumen* (value & strategy). |
| **Supportive / Controlling / Directive PMO** | Low control (templates/training) → Moderate control (compliance/gates) → High control (PMO manages projects directly). |
| **Project Charter** | Short (1–3 page) sponsor-issued document authorising the project, naming the PM + authority, and fixing SMART criteria. |
| **Iron Triangle** | **Scope, Time, Cost** with **Quality** in the center; fixing all 3 causes quality to drop silently. |
| **Scope Creep vs Gold Plating** | Scope creep = unapproved external additions; Gold plating = unrequested features added by the team. |
| **MoSCoW** | *Must* (`≤ 60%` effort, mandatory), *Should* (important, has workaround), *Could* (nice-to-have, cut first), *Won't* (excluded). |
| **Crashing vs Fast-Tracking** | Crashing = add resources to critical path (trades money for time); Fast-tracking = overlap sequential tasks (trades rework risk for time). |
| **Constraint vs Assumption** | Constraint = fixed imposed limit (`200 USD` cap); Assumption = believed planning factor needing an owner + validation date. |
| **Performance Baseline** | Approved scope + schedule + cost plans; changed only via approved change requests (never edited silently). |
| **Phase Gate** | End-of-phase sponsor review deciding: continue, continue with changes, stop, or repeat. |
| **V-Model** | Bend waterfall into a V mapping Requirements→Acceptance, System→System, Architecture→Integration, Module→Unit tests. |
| **Definition of Done (DoD) vs Ready (DoR)** | DoD = sprint-wide releasability commitment (`≥ 80%` coverage, CI green); DoR = entry checklist before sprint planning. |
| **PRINCE2 Manage by Exception** | Board sets tolerances (time/cost/scope/quality/risk/benefits/sustainability); PM decides inside them and escalates only breaches. |
| **Scrum-fall** | Sprints that only code followed by a separate big test phase—agile ceremonies with waterfall risk. |
| **WBS 100% & 8/80 Rules (Ch 4)** | Child work packages must sum to 100% of parent scope; leaf packages target `8–80 h` (`1–10 days`) and use deliverable nouns. |
| **PERT & CPM Float (Ch 5)** | $E = (O + 4M + P)/6$, $\\sigma = (P-O)/6$; **Total Float** $= LS - ES$, **Free Float** $= \\min(ES_{\\text{succ}}) - EF$. |
| **EVM & Forecasting (Ch 6)** | $SV = EV - PV$, $CV = EV - AC$, $SPI = EV/PV$, $CPI = EV/AC$, $EAC = BAC/CPI$ (typical), $TCPI = (BAC-EV)/(BAC-AC)$. |
| **Cost of Quality & Rule of 10 (Ch 7)** | Conformance (Prevention + Appraisal) vs Non-conformance (Internal + External failure); post-release defects cost ~10×–100× more. |
| **RACI & Brooks’s Law (Ch 8)** | Exactly 1 **A** and $\\ge 1$ **R** per RACI row; communication channels $= n(n-1)/2$ cause late team additions to slow delivery. |
| **EMV & Risk Trigger (Ch 9)** | **EMV** $= P \\times \\text{impact}$ sizes the PM’s contingency reserve; a **trigger** fires the contingency plan (and fallback if needed). |
| **BLUF & RAG Status (Ch 10)** | Bottom Line Up Front (`< 200 words`) with explicit ask; overall **RAG = worst area** (never average). |
| **Power/Interest & C/D Matrix (Ch 11)** | Manage Closely, Keep Satisfied, Keep Informed, Monitor; close engagement gaps (`C → D`) with evidence-backed actions. |
| **FPIF PTA & BATNA (Ch 12)** | $PTA = (\\text{Ceiling} - \\text{Target Price})/\\text{Buyer Share} + \\text{Target Cost}$; protect SLA, IP, data protection, and exit clauses. |

---

## Related in Other Subjects
- **ADRs & Quality-Attribute Scenarios:** Compare Project Decision Records (`DR-02`, `TDR-01`) and NFRs with Architectural Decision Records and ATAM in [Software Engineering Concepts — Overview](#Software%20Engineering%20Concepts/overview.md) and [Software System Architecture — Overview](#Software%20System%20Architecture/overview.md).
