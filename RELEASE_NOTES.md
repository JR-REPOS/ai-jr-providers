# Release Notes — v1.0.0

**Universal AI Endpoint Manager** — first production release (V1).

## Highlights

- **Provider management** — create, edit, duplicate, delete, favourite, search, and sort AI providers. Supports OpenAI, Anthropic, Gemini, OpenRouter, Groq, Azure OpenAI, Ollama, LM Studio, vLLM, OpenAI-compatible, and custom types.
- **Model management** — fetch models from a provider (OpenAI-compatible / Anthropic / Gemini adapters) and add models manually with validation.
- **Connection testing** — ping endpoints, validate keys/models, measure latency, and surface friendly errors (network / timeout / auth / 404 / invalid endpoint).
- **Streaming chat** — pick a provider + model and chat with live token streaming, markdown + code-block rendering, copy, auto-scroll, and clear/delete.
- **Settings & data** — theme (dark/light), accent colour, chat parameters, and JSON import / export / backup / restore with merge + replace strategies.
- **Polish** — mobile-first layout with safe-area support, route page transitions, swipe-to-action provider cards, toasts, skeletons, and empty/error states.

## Technical

- React 18 + Vite, path-alias module structure matching `AI/architecture.md`.
- Storage abstraction over `localStorage` with a Puter.js fallback when `window.puter` is present (no backend required).
- Provider adapter layer (`ProviderFactory`) for provider-specific API shapes.
- 20 service smoke tests (`npm test`); ESLint + Prettier configured.

## Verification

- `npm run build` passes; `npm run lint` clean; `npm test` → 20/20 passing.
- Manual test matrix documented in `TESTING.md` (functional / device / browser).
- Release checklist tracked in `todo.md` (Release Checklist section).

## Upgrade notes

None — first release. Data lives in the browser (localStorage / Puter.js); use **Settings → Backup** before clearing site data.
