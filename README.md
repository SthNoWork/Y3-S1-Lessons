# Study Hub — Zero-Build AI-Powered Exam & Slide-Sync Site

A static, zero-build GitHub Pages study hub (`index.html` + `manifest.json` + `sw.js`) designed to pair with any AI coding assistant (Antigravity, Claude Code, Codex, Cursor, Copilot). Drop your lecture slides, quizzes, labs, and teacher hints into a subject folder—your AI turns them into an interactive study site with **Slide Sync**, **Course Overviews**, **Full vs Shortcut Exam Views**, **KaTeX Math**, **Mermaid Diagrams**, and **Offline Mode**.

---

## Key Features

- **Slide Sync Mode (`.pdf` & `.pptx`):** View lecture slides side-by-side with the exact Q&A cards mapped to each slide, toggle **Hide Q&A** to self-test, and write per-slide notes (`Copy Notes` exports Markdown).
- **Automatic `.pptx` → `.pdf` on Deploy:** GitHub Actions (`.github/workflows/pages.yml`) converts any `*/Slides/*.pptx` decks to `.pdf` via headless LibreOffice before building `manifest.json` so diagrams render visually on GitHub Pages.
- **Course Overview & Technical Vocabulary Decoder:** Every subject opens with what the course means, 6 Core Ideas, key formulas, and a Technical Vocabulary Decoder.
- **Master `questions.json` + Exam Shortcuts:** Whole-course questions live at `<Subject>/questions.json` while `<Subject>/Midterm/` holds `midterm-full.json` (all midterm weeks) and `midterm-shortcut.json` (focused on teacher-picked quizzes, review guides, and `Note.md` exam hints).
- **Rich Filtering & Tracking:** Filter by `Core`, `Theory`, `Practical`, `Formula`, `Extra` (AI-added foundation & worked calculation problems), or `☆ Review`, mark weeks done (`Hide done`), use **25-min Focus Sprint**, **`F`** Focus Mode, **`Ctrl+K`** search, and **Save Offline**.

---

## Quick Start (3 Steps)

### 1. Fork or Use This Template
Click **Use this template** (or **Fork**) on GitHub, then clone your new repository locally.

### 2. Enable GitHub Pages (Auto-Configured)
- **If you clicked "Use this template"** on a public repo, `.github/workflows/pages.yml` (`enablement: true`) automatically enables GitHub Pages on your first push.
- **If you clicked "Fork":** GitHub pauses Actions on new forks by default—open the **Actions** tab once and click **"Enable workflows"** (or set **Settings → Pages → Build and deployment → Source: GitHub Actions**).

### 3. Add a Subject & Prompt Your AI
Create a folder at the repository root for your course (any root folder is automatically a subject):

```text
My Subject/
├── Slides/      # w01-slides.pdf, w02-slides.pptx, ...
├── Quiz/        # w01-quiz.docx, mock-midterm.md, ...
├── Practical/   # lab-01.pdf, w01-practice.docx, ...
└── Extra/       # teacher-provided study guides, past exams, ...
```

Open the repo in your AI coding assistant and run:

> `Read AGENTS.md and AUTHORING-GUIDE.md, then interview me to create Note.md and build the study guide for "My Subject".`

The AI will ask you 6 quick questions (exam weeks, format, teacher-picked quizzes, review files, class hints, and short file naming) to generate `My Subject/Note.md` and build the complete study suite. Commit and push to `main` to deploy!

---

## File Naming Convention (Recommended)

Keep filenames short, lowercase `kebab-case` with **no spaces** and zero-padded numbers so decks sort consistently:
- **Slides (`Slides/`):** `w01-slides.pdf`, `w02-slides.pptx`, `w07-review.pdf`
- **Labs / Practicals (`Practical/`):** `lab-01.pdf` .. `lab-06.pdf` or `w01-practice.docx`
- **Quizzes (`Quiz/`):** `w01-quiz.docx` .. `w07-quiz.docx`, `mock-midterm.md`
- **Extra (`Extra/`):** `midterm-study-guide.pdf`

*(Slide Sync automatically detects week numbers from `w01`..`w16`, `week 01`, or `lecture 1`.)*

---

## Pulling Future Engine Updates

Because the app engine (`index.html`, `sw.js`, `.github/`, `AGENTS.md`, `AUTHORING-GUIDE.md`) stays separate from your `<Subject>/` folders:
- On GitHub: click **Sync fork** on your repository page.
- Locally via CLI:
  ```bash
  git remote add upstream https://github.com/SthNoWork/study-hub.git
  git pull upstream main
  node .github/scripts/generate-manifest.js
  ```

---

## License

[MIT](./LICENSE)
