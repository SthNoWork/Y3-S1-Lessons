# Study Hub — Feature & Content TODO

## Engine & Learning UX (`index.html`)
- [x] **Copy Question for AI on Cards:** Added a single `Copy Question` button on every card (in both study/quiz view and Slide Sync) with hover tooltip + toast so you can paste directly into ChatGPT, Claude, or Gemini.
- [x] **Interactive Clickable QCM Self-Check + Exam Timer Mode:** Clickable `.qa-choice` options with instant green/red grading, live `QCM: X / Y` score pill, and `Mock Exam (60m)` shuffled 60-minute timed mode.
- [x] **HTML Slide Sync Support:** Added `.html` slide deck indexing, slide counting, and `#<pageNum>` navigation inside `#syncHtmlFrame`.
- [x] **Spaced-Repetition / Missed-Only & Shuffle Controls:** Added `Missed (N)` filter (`localStorage` persisted, auto-flagged on wrong QCM picks + manual toggle) and `Shuffle` button.
- [x] **Blind Code-Output Tracing Mode:** Added global & per-card `Scratchpad` textareas (`localStorage` persisted) for tracing code output/math before opening answers.

- [x] **Favorite / Pinned Subjects in Sidebar (`index.html`):** Added a `☆`/`★` pin button on the right of each subject folder in the left sidebar (`localStorage` persisted) that pins favorited subjects to the top while keeping remaining subjects below in default order.

## Content & Cross-Subject
- [x] **Cross-Subject Links:** Added `## Related in Other Subjects` sections across `Network System Design/overview.md`, `Software System Architecture/overview.md`, and `Software Engineering Concepts/overview.md`.
- [x] **Convert Remaining Subjects (`Internet Programming`):** Completed onboarding (`Note.md`), organized `Slides/`, `Practical/`, and `Extra/`, and built `overview.md`, `_components/`, `questions.json`, `study.json`, `what-to-remember.json`, `Midterm/midterm-full.json`, and `Midterm/midterm-shortcut.json`.
