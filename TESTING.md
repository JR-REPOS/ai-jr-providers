# Testing — Universal AI Endpoint Manager (V1)

## Automated smoke tests

Run with:

```sh
npm test
```

`scripts/smoke-entry.mjs` (bundled via esbuild by `scripts/run-smoke.mjs`) exercises the core services under Node with browser shims (`localStorage`, `performance`, `URL`). It currently covers:

- **M2 Provider CRUD** — create, list, update, favourite, duplicate, remove.
- **M3 Models** — add (validate + dedupe), reject empty id, edit, remove.
- **M7 Import/Export** — export build, version, JSON validation, merge (skip duplicates), replace.
- **M5 Chat** — chat create/persist/remove lifecycle.

These run without a browser or network. They do **not** exercise the React UI or live provider APIs.

## Manual functional testing

Perform in the browser (`npm run dev`):

- [ ] Add provider (each type prefills Base URL correctly)
- [ ] Edit provider (fields persist)
- [ ] Duplicate provider
- [ ] Delete provider (confirm dialog)
- [ ] Favourite provider (surfaces on Home)
- [ ] Search providers (by name/type/model)
- [ ] Sort providers (name / recent / type)
- [ ] Fetch models (with a real endpoint + key)
- [ ] Test connection (success + each failure mode)
- [ ] Add / edit / remove manual model
- [ ] Chat: send message, see streamed reply, markdown + code blocks render, copy message, auto-scroll, clear, delete chat
- [ ] Settings: change theme/accent, toggle options, save
- [ ] Import JSON (merge + replace), Export, Backup, Restore

## Device testing

- [ ] Android (Chrome)
- [ ] iPhone (Safari)
- [ ] Tablet (portrait + landscape)
- [ ] Desktop (wide layout, centered shell)

## Browser testing

- [ ] Chrome
- [ ] Edge
- [ ] Firefox
- [ ] Safari

## Live provider integration (sanity)

With a valid API key, verify chat + model fetch against: OpenAI, Anthropic, Gemini, OpenRouter, Groq, Ollama (local), LM Studio (local), Azure OpenAI, OpenAI-compatible.

## Notes

- Storage defaults to `localStorage`; Puter.js is used automatically when `window.puter` is present.
- Network/timeout/auth errors should show friendly messages via `friendlyError`.
