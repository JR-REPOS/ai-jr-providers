# ai-jr-providers

Universal AI Endpoint Manager — a mobile-first web app to manage, test, and chat with AI providers from one interface. Built with React + Vite, powered by Puter.js.

## Run the app

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the build
```

Storage uses `localStorage` by default, with a Puter.js fallback when `window.puter` is available — no backend or login required to run locally.

## Project layout

- `src/` — application code (React + Vite), see `AI/architecture.md` for the full structure
- `AI/` — planning & spec docs (context, requirements, architecture, api-spec, design, tasks, etc.)
- `todo.md` — V1 task checklist (generated from `AI/tasks.md`); implemented tasks are checked
- `tasks-issues.md` + `create-issues.sh` — GitHub issue stubs

## Build status

M1 (Foundation), M2 (Provider Management), and M3 (Model Management) are implemented. M4 (Testing) is partially done; M5–M9 are pending. See `AI/plan.md` → "Build Status" for the full table.

## Create GitHub Issues

The V1 task list (Milestones 1–9 + Release Checklist) is tracked in `todo.md` and mirrored as GitHub Issue stubs in `tasks-issues.md` (generated from `AI/tasks.md`).

To create the issues on GitHub:

```sh
gh auth login
bash create-issues.sh
```

`create-issues.sh` creates one issue per task, labelled `milestone-1` … `milestone-9` plus `release-checklist`, targeting `JR-REPOS/ai-jr-providers` by default. Override the target with `REPO=owner/repo bash create-issues.sh`.
