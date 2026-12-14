# Study Hub Authoring Guide

How to convert any subject's source files (`.pdf`/`.pptx` slides, `.docx`/`.pdf` quizzes + answer keys, practical handouts, extra study guides, and teacher notes) into clean, accurate Study Hub files (`overview.md` + `questions.json` + thin `.json` views + `_components/*.md`).

> [!IMPORTANT]
> **Golden Rule:** If `<Subject>/Note.md` is missing or empty, run the 6-question onboarding interview in [`AGENTS.md`](./AGENTS.md) **first** to build `Note.md`. Then read **every** source file in full — every slide page, every quiz, every answer key, every practical handout, every file in `Extra/`, and `Note.md`. Never skim, guess, or invent off-syllabus exam content.

---

## Step 1 — Gather & Read Every Source File

1. **Organize source files under `<Subject>/`:**
   - **`<Subject>/Slides/`:** Place `.pdf` or `.pptx` slide decks here. Include `Week N` or `Lecture N` in filenames (e.g., `Week 01 Slides.pdf`) so Slide-Sync Mode maps slides to weeks automatically.
   - **`<Subject>/Extra/`:** Place supplementary study guides, cheat sheets, or past exams here (sorted after exam guides and `Slides`, viewable inline). Use them to double-check formulas, edge cases, and common traps—without adding unrequested bloat.
   - **`<Subject>/Quizes/` (or `Quiz/`), `Practical/`:** Keep raw quizzes and practical handouts here.
   - **`<Subject>/Note.md` (Required):** Hidden from the website UI (`manifest.json` skips `Note.md`), this file holds the student/AI guidance for **Midterm and Final exams only** (or anything explicitly specified in `Note.md`): how many lectures/weeks belong to **Midterm** vs **Final**, teacher exam format hints (e.g., *"no QCM, explain only, 60% theory / 40% practical"*), and which quizzes/mocks are teacher-picked. **`Note.md` only affects `Midterm/`, `Final/`, or other targets explicitly specified inside `Note.md`—never let `Note.md` restrict, trim, or alter `overview.md`, `study.json`, `quiz.json`, or `what-to-remember.json`.** Read `<Subject>/Note.md` **first** before building exam views.
   - **Teacher-Picked Quiz / Shortcut Rule:** **ANY quiz or mock test in the subject is assumed to be hand-picked by the teacher until `Note.md` says otherwise.** Always preserve every quiz 1-to-1 in `bank: "quiz"`, and use those teacher-picked questions + `Note.md` hints to build `Midterm/midterm-shortcut.json`.
2. **Read everything page-by-page:**
   - Read every page of every slide deck, every `Extra/` file, every quiz + instructor key, and every handout.
   - **Windows tip for `.docx` files:** If `python` is unavailable, extract `word/document.xml` text using PowerShell `.NET` `System.IO.Compression.ZipFile` or `node.exe`.

---

## Step 2 — File Architecture (`<Subject>/` Root + `<Subject>/<Exam>/`)

Keep the growing whole-course bank at **`<Subject>/`** root so new weeks, quizzes, and Final material can be appended all semester without duplicating data, and keep exam-specific folders (`<Subject>/Midterm/`, `<Subject>/Final/`) strictly to **2 thin JSON views**:

### Subject Root (`<Subject>/`, group `Course`)
1. `overview.md` → **Course Overview** (subject definition, core ideas, and vocabulary decoder in Markdown)
2. `study.json` → **Study Guide** (`source: "questions.json"`, `filter: { "bank": "study" }`)
3. `quiz.json` → **Quiz Guide** (`source: "questions.json"`, `filter: { "bank": "quiz" }`)
4. `what-to-remember.json` → **What To Remember** (`source: "questions.json"`, `filter: { "bank": "remember" }`)
5. `questions.json` → **All Questions** (single source of truth holding all weeks' `study`, `quiz`, and `remember` cards)
6. `Note.md` → Hidden from website; records Midterm/Final lecture range + teacher exam hints.
7. `_components/*.md` (or `.mmd`, `.html`) → Reusable Mermaid / Event-Storming diagrams and self-contained interactive HTML visualizers/animations, hidden from the sidebar and cached offline via `subject.assets[]`.

### Exam Subfolders (`<Subject>/Midterm/`, or `<Subject>/Final/` later) — 2 `.json` Views Only
1. `midterm-full.json` → **Midterm — Full Guide** (`source: "../questions.json"`, `filter: { "week": [1..7], "bank": ["study", "quiz", "remember"] }`)
2. `midterm-shortcut.json` → **Midterm — Shortcut** (`source: "../questions.json"`, filtered by `Note.md` guidance + teacher-picked quizzes/mocks + `"core"` mainstream pillars)

- *(Root `.md` files like `AUTHORING-GUIDE.md`, `workspace-summary.md`, and `<Subject>/Note.md` stay out of the sidebar.)*

### What Goes in `overview.md`
Every student should know what the subject means and why it matters before studying individual slides:
- **What the Subject Means (Required):** Always open `overview.md` by defining what the subject itself is. Use the verbatim Week 1 slide definition when available; **if the slides do not provide one, look up and include a standard textbook/authoritative definition** (clearly attributed).
- **Core Ideas Behind the Subject (Required):** Summarize the foundational principles that tie the whole course together, using **just enough technical terminology** (no dumbing down and no unnecessary jargon walls).
- **Full course week map:** Table of weeks/topics and key focus.
- **Recurring case study:** Exact numbers, scale targets, and constraints used across weeks.
- **Quick-reference cheat sheets:** Key formulas, status codes, thresholds.
- **Technical Vocabulary Decoder:** Whenever a technical term in the slides or Q&A might be difficult or unfamiliar to a student, add it here with a concise definition.

---

## Step 3 — Writing Accurate, Exam-Focused Questions & Answers

### 1. Study Bank (`bank: "study"`)
`study` has two jobs: **explain the slides clearly** where a slide is brief or dense, and **turn every testable slide concept into a focused Q&A card** for active recall and Slide-Sync Mode. **Keep `study` strictly a complete, neutral study guide—never filter, trim, or alter it based on `Note.md` exam rules (`Note.md` only governs `Midterm/` and `Final/`).**

- **Zero missed slide info & full Slide-Sync coverage:** Cover **every** content slide across all weeks — including Review / Midterm Review decks, tables, formulas, diagrams, callouts, and in-class exercises — mapping each card to its exact 1-based PDF page numbers via `slides: [...]`.
- **1 focused slide topic = 1 card:** Never cram 3–4 unrelated topics into one mega-card.
- **Spot hidden questions:** Scan lists, named frameworks (e.g., *"4 levels of zoom"*), embedded quotes/laws, comparison tables, formulas/math, diagram flows/legends, and callout boxes.
- **Name implicit umbrella groupings:** When a slide lists related items without naming the overarching category, state the umbrella term explicitly so the student sees how the items fit together.
- **"What is X?" foundation cards (`tag: ["theory", "extra"]`, `meta: ["Concept"]`):** Whenever a slide jumps straight into parts, steps, or comparisons of an acronym or concept without first defining what it is, add a short foundational **"What is X?"** card (using just enough technical terms, and adding difficult terms to `overview.md`'s Vocabulary Decoder) right before the detail card.
- **Prioritize popular / mainstream topics (how teachers pick exam questions):** Cover every slide for completeness, **but** put your deepest explanations, worked examples, and exam tips on the **popular, industry-standard, mainstream topics** teachers actually pick for open-ended exam questions (for example, in Software Architecture: REST, Monolith vs Modular Monolith vs Microservices, Transactional Outbox — rather than over-expanding niche footnotes like SOA). You may optionally tag those mainstream pillars with `"core"` in `tag` (Study Hub auto-discovers it into a `Core` filter button); still **never** use fake `CRITICAL` / `HIGH` / `Predicted` badges.
- **Exact facts first, clearly labeled examples below (no accuracy drift):** Lead directly with the exact slide wording, verbatim quote, formula, or table (never force a repetitive `**Key takeaway:**` opener that paraphrases away exact wording). Whenever a slide is brief or vague, add 1–2 concise, **clearly labeled** bullets underneath (`**Clarification:**`, `**Example:**`, `**Exam tip:**`) grounded in the course's own case studies, quizzes, or handouts first — never invent unverified numbers or blur added examples with official definitions.
- **Add memorable proof, quotes, or real-world stories where they make a trade-off click:** On key design or trade-off questions, include a brief, clearly labeled `**Real-world proof:**` or quote (e.g., why startups ship faster with a modular monolith, Shopify/Stack Overflow scaling a monolith, or Amazon Prime Video cutting ~90% cost by consolidating serverless steps) that concretely proves *why* engineers choose one approach over another. Use verified facts/quotes selectively where they deepen understanding—never fabricate statistics or pad trivial cards.
- **Add a few worked practical / calculation problems (`tag: ["practical", "extra"]`):** Whenever a subject involves calculations, formulas, tracing, or applied design (e.g., QPS/availability math, network delay/TCP window math, diagrams), add a few realistic worked practice problems with step-by-step calculations and units so the student can verify they know how to apply the formulas. Always include `"extra"` in `tag` on any AI-created questions or practice problems (e.g., `["practical", "extra"]`, `["theory", "extra"]`) so they are clearly separated from the professor's original slide/quiz questions and filterable via the auto-discovered `Extra` button.
- **Use just enough technical terminology:** Keep the real technical terms expected on the exam instead of dumbing everything down into plain English. Whenever a technical term might be unfamiliar or hard, define it briefly inline and add it to `overview.md`'s Vocabulary Decoder.

### 2. Quiz Bank (`bank: "quiz"`)
- Strict **1-to-1 mapping** of every original quiz question using exact question wording, exact instructor answer keys, and grading rubrics (`meta: ["3 pts"]` or `["Teacher Highlight"]`).
- **Multiple-Choice (QCM) Format:** Never show only `**Answer: b.** ...` without the options. Always include all original choices verbatim in `"choices": ["a. ...", "b. ...", "c. ...", "d. ..."]` (rendered visibly inside `<summary>` before revealing the answer). Inside `"answer"`, pick the right option at the top (`**Answer:** **b.** <exact option text>`) and put `**Explanation:** <concise rationale or working>` at the bottom. *(If `Note.md` excludes QCMs from an exam, filter them out in `Midterm/midterm-shortcut.json` or `Final/final-shortcut.json`—keep `quiz.json` faithful to the original quiz.)*

### 3. Remember Bank (`bank: "remember"`)
- Put each week's verbatim final-slide takeaways in `sections[].remember` (with optional `rememberSlide` and `callout`), plus crisp Q&A recall cards in `bank: "remember"`. Like `study.json` and `quiz.json`, keep `what-to-remember.json` neutral and unaffected by `Note.md` unless explicitly specified in `Note.md`.

---

## Step 4 — JSON Schema, Math (KaTeX), Diagrams & Audiobook Contract

### Master `questions.json` & Thin Views
```json
{
  "title": "<Subject> — All Questions",
  "blueprint": "**Exam Blueprint:** ...",
  "links": [{ "label": "Course Overview", "path": "overview.md" }],
  "sections": [
    {
      "week": 1,
      "title": "Week 1: ...",
      "rememberSlide": "Slide 19",
      "remember": ["Takeaway 1...", "Takeaway 2..."],
      "callout": { "type": "IMPORTANT", "text": "**Key Idea:** ..." }
    }
  ],
  "questions": [
    {
      "id": "study-w1-q1",
      "bank": "study",
      "week": 1,
      "slides": [5],
      "tag": ["theory", "core"],
      "meta": ["Concept"],
      "question": "What is an Architecture Decision Record (ADR)?",
      "answer": "- **Plain-English meaning:** ...\n- **Example:** ...",
      "components": ["_components/adr-example.md"]
    }
  ]
}
```
Thin view file (`study.json`, `quiz.json`, `what-to-remember.json`):
```json
{
  "title": "<Subject> — Slide Study Guide",
  "source": "questions.json",
  "filter": { "bank": "study" },
  "showRememberList": false,
  "showCallouts": false
}
```

### Formatting Rules
- **Question prompts:** Keep `"question"` concise (≤ ~150 chars). **Never** include `Question S.N:`, `[W1]`, `[CRITICAL]`, points, or `★` in `"question"` (the renderer prepends `Question S.N:` automatically), and don't duplicate `"Slide N"` in `meta` when `slides: [N]` is set.
- **QCM choices:** For multiple-choice questions, add `"choices": ["a. ...", "b. ...", "c. ...", "d. ..."]` on the card object and structure `"answer"` as `**Answer:** **<letter>.** <exact option text>\n\n**Explanation:** <rationale or working>`.
- **Tags:** Use `"theory"`, `"practical"`, `"core"`, `"extra"` (for any AI-created practice/calculation/foundation questions), or custom tags (`"formula"`, `"lab"` — auto-discovered and Title-Cased; `"radar"` displays as `Suggested`).
- **Math (KaTeX):** Study Hub renders LaTeX via KaTeX (`parseMarkdownWithMath` protects math from Markdown `_` italics). Use `$...$` inline and `$$...$$` display for multi-term equations; escape literal currency dollars as `\$` (`\$100`) and wrap code/shell variables in backticks (`` `$HOME` ``).
- **Code Formatting & Line-by-Line Explanations:** Never cram multi-statement code, multi-property interfaces/objects, or multi-clause SQL onto one line inside inline backticks—in **either** `"question"` or `"answer"`. Put a `\n` after the prompt sentence and use a properly indented fenced code block (e.g., `` ```ts ``, `` ```java ``, `` ```sql ``). Study Hub automatically renders a 1-based line-number gutter on every fenced code block; whenever an answer explains code, reference exact line numbers (`**Line 1:** ...`, `**Lines 2–3:** ...`) matching the fenced block.
- **Interactive Visualizations & Animations (`_components/*.html`):** Use across **any subject** wherever live motion helps students see how a mechanism works—using two complementary types:
  1. **Interactive Simulators:** For stateful/algorithmic trade-offs (e.g., consistent hashing vs `mod N`, quorum $R+W>N$, JS event loop, circuit breaker, TCP congestion, packet scheduling, CPM critical path, SDLC delivery). Include hands-on controls plus a unified control strip (`Auto: OFF / ON`, `Req/s` selector `0.5/s`–`5/s`, and `Anim Speed` slider `0.5x`–`3.0x`).
  2. **Visual Explainer Animations:** For step-by-step flows, handshakes, header/packet rewrites, and lifecycles (e.g., router-hop encapsulation & TTL, DHCP DORA, DNS resolution, TCP/TLS handshakes, NestJS request pipeline) where students benefit from simply watching it run. Keep them lightweight, clean, and uncluttered, **start them with `Auto: ON`** by default, and still include the unified control strip (`Auto: ON / OFF`, `Req/s`, `Anim Speed 0.5x–3.0x`) + a `Step` button.
  Every widget must keep visual hierarchy clean (prominent primary nodes, smaller color-matched secondary/vnode dots, no dense dot clouds), verify initial load with zero runtime JS errors (every `getElementById` ID exists in the HTML), be a single self-contained `.html` file in `<Subject>/_components/` (inline CSS + SVG/Canvas + vanilla JS, zero external CDN links), read `?theme=dark|light`, listen for `postMessage({ type: 'study-theme', theme })`, post `{ type: 'study-widget-height', height }` for auto-sizing, and attach to cards via `"components": ["_components/<name>.html"]`.
- **Card Display Behavior:** Non-MCQ cards default to auto-open (controllable per user via the **Auto-open** toolbar toggle), while QCM cards remain collapsed until answered.
- **Audiobook TTS:** Keep each bullet, paragraph, or table row ≤ ~450 chars (1 block = 1 TTS chunk). Wrap any non-spoken hint with `<p data-no-audio>...</p>`.
- **Diagrams (`_components/*.md`):** Place fenced `mermaid` (`flowchart TD`/`LR`, `sequenceDiagram`, `stateDiagram-v2`, `classDiagram`, `erDiagram`) or `event-storming` blocks inside `_components/*.md`. Double-quote Mermaid labels containing `()`, `/`, `:`, or special chars; **never** use HTML tags (`<br>`, `<b>`) inside Mermaid labels; aim for ≤ ~2.5:1 width:height (prefer `flowchart TD` for 3+ subgraphs).

---

## Step 5 — Verification Checklist

Before finishing any subject:
- [ ] `overview.md` clearly defines what the subject means (from slides or standard authoritative definition if absent), states the core ideas behind the subject, and includes any difficult/unfamiliar technical terms in its Vocabulary Decoder.
- [ ] Every content slide across all weeks (including Review decks, hidden questions, and `"What is X?"` cards) is covered with accurate 1-based `slides: [...]`.
- [ ] Every verbatim quote, formula, and table matches the original slides; added examples are clearly labeled; popular/mainstream exam topics have thorough examples and walkthroughs.
- [ ] Every original quiz question is mapped 1-to-1 in `bank: "quiz"` with instructor keys/rubrics, and QCM quiz cards include all original `"choices"`, the picked answer, and `**Explanation:**` at the bottom.
- [ ] Any AI-created practice/calculation or foundation questions are tagged `"extra"`, and calculation-heavy subjects include a few worked `["practical", "extra"]` problems with full step-by-step units.
- [ ] `questions.json` is valid JSON, zero `Question S.N:` prefixes in `"question"`, zero banned labels, every `_components/*.md` file exists on disk, and LaTeX math uses valid `$...$` / `$$...$$`.
- [ ] All multi-statement/multi-clause code in both `"question"` and `"answer"` uses indented multi-line fenced code blocks (never crammed onto one line) with exact `**Line N:**` explanations.
- [ ] Any `_components/*.html` widget (Interactive Simulator or Visual Explainer Animation) exists on disk, animates cleanly without clutter, includes `Auto: OFF / ON` (`Auto: ON` default for watch-and-learn explainers), `Req/s`, and `Anim Speed` (`0.5x`–`3.0x`) controls, renders on initial load with zero JS errors, has zero external CDN links, and supports dark/light themes + `study-widget-height` auto-sizing.
- [ ] `manifest.json` is regenerated (confirming root docs and `_components/` are excluded from the sidebar while `_components/*` appear in `assets[]`).
