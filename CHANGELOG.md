# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/), and this project adheres to
[Semantic Versioning](https://semver.org/).

## [1.0.0] — 2026-07-20

First production release (V1 — Universal AI Endpoint Manager).

### Added
- **Provider management** — create, edit, duplicate, delete, favourite, search, and sort AI providers. Templates for OpenAI, Anthropic, Gemini, OpenRouter, Groq, Azure OpenAI, Ollama, LM Studio, vLLM, OpenAI-compatible, and custom.
- **Model management** — fetch models from a provider (OpenAI-compatible / Anthropic / Gemini adapters) and add models manually with validation.
- **Connection testing** — ping endpoints, validate keys/models, measure latency, and surface friendly errors (network / timeout / auth / 404 / invalid endpoint).
- **Streaming chat** — pick a provider + model and chat with live token streaming, markdown + code-block rendering, copy, auto-scroll, and clear/delete.
- **Settings & data** — theme (dark/light), accent colour, chat parameters, and JSON import / export / backup / restore with merge + replace strategies.
- **Polish** — mobile-first layout with safe-area support, route page transitions, swipe-to-action provider cards, toasts, skeletons, and empty/error states.
- **Tooling** — ESLint + Prettier config, service smoke tests (`npm test`, 20 passing), and `create-issues.sh` for GitHub issue generation.
- **Docs** — `README.md`, `AI/` planning specs, `TESTING.md`, `RELEASE_NOTES.md`, `SCREENSHOTS.md`, `todo.md`.

### Technical
- React 18 + Vite with a path-alias module structure matching `AI/architecture.md`.
- Storage abstraction over `localStorage` with a Puter.js fallback when `window.puter` is present (no backend required).
- Provider adapter layer (`ProviderFactory`) for provider-specific API shapes.

[1.0.0]: https://github.com/JR-REPOS/ai-jr-providers/releases/tag/v1.0.0
