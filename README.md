# ai-jr-providers

Universal AI Endpoint Manager — a mobile-first web app to manage, test, and chat with AI providers from one interface. Built with React + Vite, powered by Puter.js.

## Run the app

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the build
npm run lint     # eslint on src/
npm run format   # prettier --write on src/
npm test         # service smoke tests (Node + esbuild)
```

Storage uses `localStorage` by default, with a Puter.js fallback when `window.puter` is available — no backend or login required to run locally.

## Project layout

- `src/` — application code (React + Vite), see `AI/architecture.md` for the full structure
- `AI/` — planning & spec docs (context, requirements, architecture, api-spec, design, tasks, etc.)
- `todo.md` — V1 task checklist (generated from `AI/tasks.md`); implemented tasks are checked
- `tasks-issues.md` + `create-issues.sh` — GitHub issue stubs
- `TESTING.md` — functional / device / browser test plan
- `RELEASE_NOTES.md` — v1.0.0 release notes

## Build status

V1 is feature-complete (Milestones M1–M9). Features include provider CRUD with search/sort/favourite, model discovery + manual models, connection testing with friendly errors, streaming chat (OpenAI-compatible / Anthropic / Gemini), settings with import/export/backup, route page transitions, and swipe-to-action provider cards.

- `npm test` runs 20 service smoke tests (passing).
- `todo.md` tracks V1 tasks (130/146; remaining items are the manual Release Checklist gate).
- See `AI/plan.md` → "Build Status" for the full milestone table and `TESTING.md` for the test plan.

## Create GitHub Issues

The V1 task list (Milestones 1–9 + Release Checklist) is tracked in `todo.md` and mirrored as GitHub Issue stubs in `tasks-issues.md` (generated from `AI/tasks.md`).

To create the issues on GitHub:

```sh
gh auth login
bash create-issues.sh
```

`create-issues.sh` creates one issue per task, labelled `milestone-1` … `milestone-9` plus `release-checklist`, targeting `JR-REPOS/ai-jr-providers` by default. Override the target with `REPO=owner/repo bash create-issues.sh`.
