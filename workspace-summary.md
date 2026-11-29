# Workspace Summary

## 1. Stack & Purpose
- GitHub Pages all-in-one study renderer (`index.html` + `manifest.json` + `sw.js` + `.github/workflows/pages.yml` + `.github/scripts/generate-manifest.js`), low-glare Deep Focus Slate (dark default) / Soft Daylight palette. Renders Markdown & JSON study guides (`Software System Architecture/Midterm/*`, `Network System Design/Midterm/*`) with Mermaid, `event-storming` boards, KaTeX math, `<details>` Q&A cards, section/tag filters (`Core`, `Theory`, `Practical`, `Formula`, `Extra`, `Review`), and Slide-Sync Mode.

## 2. Map & Flow
- `index.html`: Study Hub shell (`manifest.json` + GitHub Trees API fallback on `*.github.io`); fonts Space Grotesk / IBM Plex Sans / IBM Plex Mono; 25-min Focus Sprint (`#timerBtn`), Focus Mode (`F`), progress beam, sidebar (`Ctrl+K`/`/`), auto-TOC (`#mdOutline`), `##` mastery checkpoints (`localStorage`), section dropdown (`#mdSectionFilter`), `Hide done` toggle (`#mdHideDoneBtn`, `study-hide-done`), tag filters (`All`, `Core`, `Suggested`=`radar`, `Theory`, `Practical`, `Formula`, `Extra`, `Review (N)`), centered `max-width: 1000px` `.md-toolbar`/`.md-article` reading column with `.qa-grid`, GitHub alerts, `.md-mermaid-box`, `event-storming` sticky boards.
  - **Quick-Start & Native `<dialog>` Tutorial** (`#overviewGuide`, `#tutorialBtn`, `#tutorialDialog`): 4-step workflow recommending `overview.md` + `Slide Sync` + tag filters, using native `<dialog closedby="any">` with `overscroll-behavior: contain` and Safari backdrop fallback.
  - **Card tag pills & review stars** (`decorateCards`): `.qa-tag-row`/`.qa-tag-pill` rendered in `<summary>` from `data-tag` + `data-meta` + `data-review`; `.qa-review-btn` (`☆`/`★`) flags cards into the `Review (N)` filter (`study-review:<path>`).
  - **Slide-Sync Mode** (`#slideSyncBtn` + `#syncPane`): supports both `.pdf` (PDF.js canvas) and `.pptx` (JSZip + XML text view) slides on left + matching `study.json`/`study.md` Q&A cards on right (`data-slides` / `data-meta`), cross-week `◀ Prev` / `Next ▶` (`←`/`→`), `Hide Q&A` toggle (`study-sync-hide-qa`), `Skip empty` & `Auto-expand`, and full-CRUD per-slide Note Box (`study-sync-notes::<subject>`, rendered inside `#syncQaList` with `Slide N` meta badge + `Copy Notes (N)` Markdown export).
  - **JSON Master Bank & `_components/`** (`resolveJsonDeck` + `buildHtmlFromJsonDeck` + `loadComponentSlot`): renders `questions.json` (single source of truth) and thin filtered views (`study.json`, `quiz.json`, `what-to-remember.json` via `source` + `filter`), lazily loading `_components/*.md|mmd` Mermaid/Event-Storming snippets on card open.
  - **KaTeX Math Rendering** (`parseMarkdownWithMath` + `renderMathInEl`): masks `$...$`/`$$...$$`/`\(...\)`/`\[...\]` before Marked so underscores aren't turned into `<em>`, renders via KaTeX, and caches KaTeX CSS/JS/`.woff2` fonts in `sw.js`.
- `sw.js`: service worker (network-first, cache-fallback, active only while cache `study-hub-offline-v1` exists). Handles `CACHE_ALL` / `CLEAR_CACHE` messages from `#offlineBtn`; serves cached `index.html` for offline navigations.
- `.github/scripts/generate-manifest.js` & `manifest.json`: single shared generator (used locally and by `.github/workflows/pages.yml`); treats every visible non-`_` root directory as a subject and stores `file.path` and `subject.assets[]` relative to that subject folder (`normalizeManifest()` in `index.html` resolves full paths at runtime); groups sorted `Midterm → Slides → Extra` via `rankGroup()`, natural numeric sort.
- `Software System Architecture/Midterm/overview.md`: Course Overview (Week 1 Slide 6 quotes, 6 Core Ideas, 16-week map, FoodHub numbers/constraints, KaTeX Core Exam Formulas, HTTP status codes, 20-term Technical Vocabulary Decoder).
- `Software System Architecture/Midterm/questions.json` + `_components/*.md`: master question bank (**235 cards**: `105 study` including `46 core` & `26 extra`, `91 quiz`, `39 remember`) + 9 extracted Mermaid/Event-Storming component snippets.
- `Software System Architecture/Midterm/study.json`, `quiz.json`, `what-to-remember.json`: thin filtered views referencing `questions.json` (`source` + `filter.bank`).
- `Software System Architecture/Midterm/TeachersNode.md`: exam specs (Fri 27 Nov 2026, ~10 open questions, no QCM, 30% grade, 60% theory "explain" / 40% practical, Weeks 1–7).
- `Software System Architecture/Slides|Practical|Quiz|Extra/*`: source slides, handouts, quizzes, and `SOFTWARE_ARCHITECTURE_EXAM_STUDY_GUIDE.pdf`.

## 3. Markdown Authoring Spec (Instructions for Converting Any Future Subject)
Full playbook: see `AUTHORING-GUIDE.md`.
Follow this exact structure when converting new lectures, slides, handouts, or quizzes into `.md` so the renderer, section/tag filters, and audiobook work cleanly without code changes:
1. **Path & order:** Save under `<Subject>/<Topic>/<file>.md` (plus `.pdf` slides if any). `overview.md` sorts first (`Course Overview`), `study.md` second (`Study Guide`), `quiz.md` third (`Quiz Guide`), then alphabetical. Push to `main`; `.github/workflows/pages.yml` rebuilds `manifest.json`.
2. **Standard guide layout order (`overview.md`, `study.md`, `quiz.md`):**
   - `overview.md`: exact course definition quotes, plain-English 6 Core Ideas (simple everyday wording), week-by-week course map, recurring case study + numbers, HTTP/quick reference, Hard Vocabulary Decoder.
   - `study.md`: `# <Subject> — Slide Study Guide` → `> [!IMPORTANT]` Exam Blueprint → links to `overview.md` & `quiz.md` → `## Section 1 — Week 1: …` .. `## Section K — Week K: …`. Explains the slides clearly where slides are brief (pairing exact slide wording with concrete FoodHub examples, crash/attack walkthroughs, or exam tips so Slide-Sync Mode adds real value instead of repeating the slide), adds short plain-English **"What is X?"** foundation cards (`data-meta="Concept · Slide N"`) before any slide that jumps straight into parts/steps of an undefined term (e.g., ADR, C4, QAS, TLS, DNS, CORS, 2PC), and recognizes **"hidden questions"** tucked inside lists, tables, diagrams, and callout boxes (e.g., C4's 4 levels of zoom), turning each slide topic into **1 simple quiz-style question** (`data-meta="Slide N"`), with zero invented filler or mock exams.
   - `quiz.md`: links to `overview.md` & `study.md` + `## Section <N> — Week <N>: <Title>` with all quiz questions mapped 1-to-1 verbatim with instructor answer keys & rubrics.
3. **One topic per card (no mega-cards):** Split multi-part topics into focused `<details>` cards phrased directly as **how the exam asks it** (aim for `<summary>` ≤ ~150 chars). Never cram 3–4 unrelated sub-questions into one card.
4. **Card attributes (`data-tag`, `data-meta`):**
   - `<details data-tag="..." data-meta="...">`
   - `data-tag`: space-separated filter categories (`theory`, `practical`, `radar`→"Suggested", or any custom tag like `formula`, `lab` — auto-discovered and Title-Cased).
   - `data-meta` (optional): non-spoken badges separated by ` · ` (e.g. `4 pts · W6 · Teacher Note`). Both render as silent pills and are never spoken.
5. **Question title (`<summary>`):**
   - `<summary><strong>Question <Section>.<Num>:</strong> <single clear exam prompt></summary>` followed by a blank line (required for Markdown inside `<details>`). Numbering restarts at 1 per section (`1.1`, `1.2`, `2.1`, …).
   - NEVER put `[CRITICAL]`, `[HIGH]`, `[Theory]`, `[W1 · Q1]`, points, or `★` in `<summary>`.
6. **Key-point-first answers (audiobook = 1 chunk per block):**
   - Start each answer with `**Key takeaway:** <1 concise sentence>`, followed by short bullets (`-` / `1.`) or simple tables. Keep each paragraph/bullet/row ≤ ~450 chars so TTS stays smooth.
   - Wrap any non-spoken hint/meta inside `<details>` with `data-no-audio` (e.g. `<p data-no-audio>...</p>`). Never rely on hardcoded JS text filters.
7. **Diagrams & alerts:**
   - **Aspect ratio & readability:** Target ≤ ~2.5:1 width:height so diagrams fit cleanly inside the centered `1000px` reading column. Use `flowchart TD` (not `flowchart LR`) when chaining 3+ multi-node subgraphs; `renderMermaidBox()` enforces a readable floor (`>= 0.75x` or `>= 180px` tall) with horizontal scroll for wide diagrams.
   - **Mermaid syntax:** Supported types only (`flowchart TD`/`LR`, `sequenceDiagram`, `stateDiagram-v2`, `classDiagram`, `erDiagram`); ALWAYS double-quote node/edge labels containing `()`, `/`, `:`, or special chars; NEVER use HTML tags (`<br>`, `<b>`) inside Mermaid labels. Leave blank lines around fenced blocks inside `<details>` (rendered lazily on open, skipped by audiobook); place GitHub alerts (`> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`) outside `<details>`.
8. **Naming:** Call AI-suggested practice questions "Suggested" (`radar` tag); never label questions "predicted/critical/high".

## 4. Data & Conventions
- Theme in `localStorage['study-theme']` + `document.documentElement.dataset.theme` (`'dark' | 'light'`).
- Suggested (`radar`) cards use calm Soft Indigo (`--indigo`); `--coral` reserved for `[!CAUTION]` and timer-done pulse.
- Audiobook deck rebuilds via `rebuildAudioDeck()` after render, filter clicks, section filter, hide-done, or shuffle.

## 5. Decisions
- Pure `.md` rendering only; browser TTS + optional SW offline cache (`sw.js`).
- No hardcoded text filters in JS; non-spoken content uses `data-no-audio` or `data-tag`/`data-meta`.

## 6. State
- Done: Audiobook Player (full Q + 1 bullet/block, section announce/jump, shuffle, bookmark, MediaSession, review flags), Offline Save toggle + `sw.js` (including PDF.js & `_components/`), inline PDF slide viewer (`#pdfPane`/`#pdfFrame`), **Slide-Sync Mode** (`#syncPane` locked single-page PDF.js + matching Q&A cards + `Hide Q&A` toggle + full-CRUD Note Box & `Copy Notes`), **Master `questions.json` + thin views (`study.json`, `quiz.json`, `what-to-remember.json`) + `_components/*.md`**, `Extra/` folder indexing (`rankGroup()` + ALL-CAPS `humanizeTitle()`), Soft Indigo radar palette, centered `1000px` reading column, Mermaid aspect-ratio readability floor (`.is-wide` + `flowchart TD`), `Software Architecture/Midterm/overview.md`, `AUTHORING-GUIDE.md`, and upgraded `Network System Design/Midterm/` (`overview.md` with Kurose & Ross definition + 19-term Technical Vocabulary Decoder, `questions.json` with 145 cards: `96 study` covering 100% of W1–W7 slides + Labs 1–6 + `extra` foundation/worked-calculation cards + `core` mainstream tags, `20 quiz`, `29 remember`; 5 `_components/*.md` diagrams; `manifest.json`).
- Next: Push to GitHub to deploy Pages and auto-regenerate `manifest.json`; test `Network System Design` in Study Hub.
- Not Explored: Course folders outside `Software Architecture` and `Network System Design`.

## 7. Commands
- None required (static site). Inline scripts & `sw.js` syntax-checked via `node`.

## 8. Verified Working
- Inline `<script>` blocks + `sw.js` syntax-checked; `manifest.json` regenerated (`Midterm: 6`, `Slides: 7`, `Extra: 1`, `assets: 9`); `questions.json` verified (229 cards: `study: 99`, `quiz: 91`, `remember: 39`, 9 `_components/*.md` files exist, 0 unmapped study slides, 12 verbatim slide quotes verified).
- Not yet verified: live audio playback, inline PDF rendering, & offline SW caching in a browser.
