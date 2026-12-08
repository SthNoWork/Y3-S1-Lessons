# Introduction To Software Engineering: Course Overview

> **Course definition:** building software that other people depend on, with a team, over months and years. Each chapter adds one engineering practice, applied to the case study **ITC Club Hub** (an application for student clubs, with its core in `C++20`).

---

## The 6 Core Ideas

1. **A product is not a program.** A software product costs about $9\times$ a program (general, tested, documented, fitted into a larger system). Software engineering is a systematic, disciplined, quantifiable approach to development, operation and maintenance.
2. **Software is hard for essential reasons.** Brooks: complexity, conformity, changeability and invisibility cannot be removed (no silver bullet); slow tools are only accidental difficulties.
3. **Scale and time cost.** Communication paths grow as $n(n-1)/2$, the cost of change rises the later a defect is found ($8.0/0.5=16\times$ in the Club Hub example), and technical debt charges interest on every later change.
4. **The application type drives the design.** Where the code runs, which quality attributes dominate, and how it is delivered all depend on the type (desktop, web, mobile, enterprise, embedded real-time, cloud, data/AI, game). Quality attributes are written as measurable six-part scenarios.
5. **Ethics is inside ordinary tickets.** Legal is the floor, not the ceiling: the SE Code (public interest first), data minimisation and consent, licences (MIT, Apache 2.0, GPL-3.0), WCAG 2.2 accessibility, responsible disclosure and a 7-step decision framework.
6. **A process orders four activities.** Specification, design and implementation, validation and evolution; models (waterfall, V, incremental, iterative, spiral, RUP) differ in how they order and repeat them. Choose and tailor with explicit criteria and written reasons.

---

## Key Formulas and Numbers

| Idea | Formula or value |
| :--- | :--- |
| Brooks product factor | $3\times3=9$ |
| Communication paths | $n(n-1)/2$: 10 for 5, 45 for 10, 1 225 for 50 |
| Availability downtime | 99.9 % of 8 760 h: 8.76 h per year |
| Frame budget | $1000\,\text{ms}/\text{fps}$: 16.7 ms at 60 fps |
| Page load time | size in bits / bandwidth: $3\times8/2=12$ s |
| Sprint capacity | $5\times6\times2=60$ h, minus 20 %: about 12 stories |

---

## Diagrams

![Brooks, scale and debt](_components/brooks-scale-debt.md)

![Application layers](_components/app-types-layers.md)

![Ethics and privacy](_components/ethics-pour-privacy.md)

![Process models](_components/sdlc-models-overview.md)

---

## Technical Vocabulary Decoder

| Term | Plain-English meaning |
| :--- | :--- |
| **Silver bullet** | A single tool that would make software 10x easier; Brooks says none exists. |
| **Technical debt** | Future cost of a shortcut: principal = cleanup work, interest = extra effort per later change. |
| **PWA** | Web app with a manifest (installable) and a service worker (offline cache), over HTTPS. |
| **SPA / MPA** | Single-page app exchanging JSON / multi-page app returning full HTML pages. |
| **Three-tier** | Presentation, application (logic), data; a tier is deployed separately, a layer is logical. |
| **QAS** | Quality attribute scenario: source, stimulus, environment, artifact, response, measure. |
| **ADR** | Architecture decision record: context, options, decision, consequences. |
| **Data minimisation** | Collect and keep only what a stated purpose needs. |
| **Copyleft** | Licence (GPL) requiring derived works to stay open under the same licence. |
| **POUR** | WCAG principles: Perceivable, Operable, Understandable, Robust. |
| **V-model** | Waterfall folded in the middle; each design level has a mirror test level. |
| **CMMI** | Five maturity levels: Initial, Managed, Defined, Quantitatively managed, Optimizing. |
