# AGENTS.md — Study Hub AI Authoring Instructions

Any AI assistant working in this repository **MUST** follow this workflow before generating or editing study materials for a subject.

> **Required Reading:** Always read [`AUTHORING-GUIDE.md`](./AUTHORING-GUIDE.md) in full before authoring content.

---

## Step 0 — New / Empty Subject Onboarding Interview (`Note.md`)

If `<Subject>/Note.md` is missing or empty (for example, right after a student forks this template and drops raw slides/quizzes into `<Subject>/`), **do not guess exam scope or shortcut rules**. Interview the user first with these 6 concise questions to build `<Subject>/Note.md`:

1. **Exam Scope:** Which lectures/weeks are covered in the **Midterm** (and **Final**, if known)?
2. **Exam Format & Constraints:** Paper-based or digital? Open *"Explain…"* questions, calculations, diagrams, or multiple-choice (QCM)? Are any question types excluded (e.g., *"no 'what is' questions"*)? What are the exam weight (%) and time limit?
3. **Teacher Quizzes Assumption:** *"By default, I assume every quiz or mock test in `Quiz/` is hand-picked by the teacher. Is that true here, or should any quiz be excluded or treated differently?"*
4. **Teacher Review Files:** *"Did the teacher give any specific review file, mock exam, or study guide inside `Extra/` or `Slides/` specifically for the Midterm or Final?"*
5. **Teacher Hints & Emphasis:** Did the teacher highlight specific topics, labs, or recurring case studies in class?
6. **Consistent File Naming:** *"Can I rename uploaded files in `Slides/`, `Practical/`, `Quiz/`, and `Extra/` to short, ordered, space-free names (`w01-slides.pdf`, `lab-01.pdf`, `w01-quiz.docx`, `midterm-study-guide.pdf`)?"*

Once answered, write `<Subject>/Note.md` (hidden from the website sidebar automatically by `manifest.json`) capturing the exam scope, verbatim teacher hints, and quiz/review rules. `Note.md` only governs `Midterm/`, `Final/`, or targets explicitly specified in `Note.md`—never alter `overview.md`, `study.json`, `quiz.json`, or `what-to-remember.json` based on `Note.md`.

---

## Step 1 — Read Every Source File in Full

Before writing a single card:
- Read **every page** of every slide deck in `<Subject>/Slides/` (`.pdf` or `.pptx`).
- Read every quiz + answer key in `<Subject>/Quiz/` (or `Quizes/`), every handout in `<Subject>/Practical/`, and every file in `<Subject>/Extra/`.
- Read `<Subject>/Note.md`.

---

## Step 2 — Subject Folder Architecture

Every visible folder at the repository root is automatically indexed as a **Subject**:

```text
<Subject>/
├── Note.md                  # Hidden from UI — exam scope & teacher hints for AI
├── overview.md              # Course definition, 6 Core Ideas, formulas & Technical Vocabulary Decoder
├── study.json               # Thin view -> questions.json (bank: "study")
├── quiz.json                # Thin view -> questions.json (bank: "quiz")
├── what-to-remember.json    # Thin view -> questions.json (bank: "remember")
├── questions.json           # Master question bank (grows all semester: study, quiz, remember)
├── _components/             # Hidden from UI — Mermaid / Event-Storming .md snippets
├── Midterm/
│   ├── midterm-full.json    # Thin view -> ../questions.json (all Midterm weeks)
│   └── midterm-shortcut.json# Thin view -> ../questions.json (teacher-picked quizzes/reviews + Note.md + core)
├── Slides/                  # w01-slides.pdf, w02-slides.pptx, ...
├── Quiz/                    # w01-quiz.docx, mock-midterm.md, ...
├── Practical/               # lab-01.pdf, w01-practice.docx, ...
└── Extra/                   # midterm-study-guide.pdf, ...
```

---

## Step 3 — Regenerate Manifest & Verify

After any edits:
1. Run `node .github/scripts/generate-manifest.js` to rebuild `manifest.json`.
2. Verify all JSON files parse cleanly, `Midterm/*.json` filters resolve valid cards, all `_components/*.md` references exist, every content slide is mapped in `bank: "study"`, and all KaTeX `$...$` delimiters are balanced.

---

## Step 4 — Remind User to Enable Deployment (First-Time Setup)

When helping a student set up a new fork or template repo for the first time, always remind them after pushing:
- **Forked repo:** Open the **Actions** tab on GitHub and click **"Enable workflows"** (GitHub disables Actions on new forks by default; once enabled, `.github/workflows/pages.yml` auto-enables GitHub Pages).
- **Template / Private repo (if site isn't live yet):** Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
