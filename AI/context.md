# Project Context

Version: 1.0

Last Updated: July 2026

---

# Purpose

Universal AI Endpoint Manager is a mobile-first web application that allows users to configure, organize, test and chat with AI providers from one central application.

The application is designed to work with virtually any AI provider, whether cloud-hosted or running locally.

The goal is to eliminate repetitive configuration work by providing one place to manage AI endpoints, API keys and models.

---

# Project Philosophy

The application should always be:

- Mobile First
- Fast
- Clean
- Minimal
- Extensible
- Provider Agnostic
- Offline Friendly
- Easy to Use

The UI should avoid unnecessary complexity while still exposing powerful features for advanced users.

---

# Target Audience

Primary users include:

- AI developers
- Prompt engineers
- Software engineers
- Researchers
- Students
- AI enthusiasts
- Local LLM users

Typical users manage multiple providers simultaneously.

---

# Core Concept

The application is NOT simply an API key manager.

It is a universal AI endpoint management platform.

Every provider should feel identical to use regardless of who hosts it.

The application should hide provider-specific differences wherever possible.

---

# Supported Provider Types

Cloud Providers

- OpenAI
- Anthropic
- Google Gemini
- OpenRouter
- Groq
- Azure OpenAI
- Together AI
- Mistral
- Cohere
- DeepSeek
- Fireworks AI
- Perplexity
- xAI

Local Providers

- Ollama
- LM Studio
- vLLM
- LocalAI
- llama.cpp server

Generic

- OpenAI Compatible
- Custom Endpoint

---

# Provider Abstraction

Every provider should implement the same interface.

Required methods:

validateConfiguration()

fetchModels()

testConnection()

chat()

Optional methods:

streamChat()

vision()

embeddings()

audio()

imageGeneration()

toolCalling()

This abstraction allows new providers to be added without changing application logic.

---

# Storage Strategy

Primary Storage

Puter Storage

Secondary Storage

Local browser storage for cache and preferences.

Future

Encrypted cloud synchronization.

---

# Provider Object

Each provider should store:

id

name

providerType

baseUrl

apiKey

organizationId

headers

timeout

selectedModel

availableModels

notes

favorite

status

dateCreated

dateModified

lastTested

lastError

averageLatency

---

# Chat Object

Each chat contains:

id

providerId

model

title

messages

created

updated

settings

---

# Message Object

Each message stores:

role

content

timestamp

tokens

latency

error

---

# Application Pages

Home

Providers

Provider Details

Provider Editor

Chat

Settings

About

Future

Diagnostics

Benchmarks

Prompt Library

---

# Navigation

Bottom Navigation

Home

Providers

Chat

Settings

Provider Details should open as a modal or stacked page depending on screen size.

---

# Mobile Design Rules

Touch friendly controls.

Large buttons.

Large spacing.

One-handed usability.

No tiny controls.

Maximum readability.

Dark mode first.

Responsive layout.

Works well on phones and tablets.

---

# User Experience Goals

Users should be able to:

Open app

↓

Select provider

↓

Chat

in less than 10 seconds.

Adding a provider should require minimal typing.

Fetching models should be one tap.

Testing connections should be one tap.

---

# Security

API keys should never be displayed in plain text by default.

Allow users to reveal keys temporarily.

Future versions should support encrypted storage.

Never send provider credentials anywhere except directly to the configured endpoint.

---

# Supported Authentication

Bearer Token

API Key

Authorization Header

Custom Headers

Organization ID

Azure API Version

Future authentication types should be pluggable.

---

# Model Discovery

Preferred method:

GET /v1/models

If unavailable:

Allow manual model entry.

Providers that use custom endpoints should define their own model discovery implementation.

---

# Error Handling

All provider errors should be normalized.

Instead of raw provider responses, display friendly messages.

Examples:

Invalid API Key

Endpoint Not Reachable

Request Timed Out

No Models Returned

Unauthorized

Rate Limited

Unknown Error

---

# Performance Goals

Launch under 2 seconds.

Provider list loads instantly.

Model fetch under 5 seconds.

Chat starts immediately.

Minimal memory usage.

---

# Future Expansion

Architecture should support:

Unlimited providers

Unlimited chats

Folders

Provider templates

Benchmarks

Health monitoring

Prompt library

Function calling

Vision

Audio

Images

Embeddings

MCP servers

Plugin system

Cloud sync

Team workspaces

---

# AI Assistant Context

When extending this project:

Never break provider abstraction.

Prefer reusable components.

Keep pages lightweight.

Keep services independent.

Avoid hardcoding provider-specific logic.

New provider support should be implemented through adapters.

The application should remain easy to maintain even after supporting dozens of providers.

Whenever a new feature is added, first consider whether it belongs in:

- a reusable component
- a provider adapter
- a shared service
- a utility helper

before implementing it directly in a page.
---

# Current Build Status

Last Updated: July 2026

The application is under active development. The codebase lives in `src/` (React + Vite).

## Implemented (committed)

- **M1 — Foundation**: project scaffold, path aliases, folder structure, global theme (dark/light), responsive layout with mobile safe-area, bottom navigation, routing, header, FAB.
- **M2 — Provider Management**: full CRUD, duplicate, favourite, search, sort; provider form with all configured fields + validation; provider cards with status indicator, last tested, model display, context menu.
- **M3 — Model Management**: model discovery (fetch/parse/save/refresh) and manual model entry/edit/remove with ID validation and dedupe.
- **M4 — Provider Testing**: connection tests (ping, key/model validation, latency, results display) via adapters; friendly error messages for network/timeout/auth/404/invalid endpoint.
- **M5 — Chat**: ChatService with streaming (SSE) for OpenAI-compatible + Anthropic, Gemini support; ChatPage with provider/model selectors, markdown rendering, code blocks, copy, auto-scroll, clear/delete.
- **M6 — Settings**: theme, accent colour, language, default provider/model, auto-fetch/auto-test, chat temperature/max tokens/streaming, import/export JSON, backup/restore, about.
- **M7 — Import/Export**: ImportExportService — export all/single provider, JSON validation, duplicate detection, merge + replace, pretty JSON, backup/restore.

## In Progress / Partial

- **M8 — UI Polish**: toasts, empty/error states, markdown styling, and loading states are present; a full responsive sweep and loading animations are still pending.

## Not Yet Started

- M9 Testing (functional/device/browser test matrix).

## Tracking

- `todo.md` — V1 checklist generated from `AI/tasks.md`; implemented tasks are checked.
- `tasks-issues.md` + `create-issues.sh` — GitHub issue stubs (one per task), not yet pushed.
