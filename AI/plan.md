# Universal AI Endpoint Manager

Version: 1.0.0

Status: Planning

Project Type: Mobile-first Web Application

Framework: React + Vite

Primary Library: Puter.js

---

# Project Overview

Universal AI Endpoint Manager is a mobile-first web application built with Puter.js that enables users to manage, organize, test and chat with AI providers from a single interface.

Instead of manually storing API keys, endpoints and model names across multiple applications, this app provides a central location for configuring providers and interacting with them.

The application supports both OpenAI-compatible APIs and provider-specific APIs.

The long-term vision is to become the Swiss Army knife for AI developers, researchers and power users.

---

# Vision

Build the best mobile-first AI provider management application.

The application should allow users to:

- Store AI providers securely
- Test provider connectivity
- Fetch available models
- Save custom models
- Chat with any configured provider
- Import and export provider configurations
- Compare providers
- Expand through modular provider adapters

---

# Goals

## Primary Goals

- Mobile-first design
- Extremely simple setup
- Universal provider support
- Fast provider switching
- Excellent UX
- No backend required
- Powered by Puter.js

---

## Secondary Goals

- Local storage
- Cloud synchronization
- Modular architecture
- Easy future expansion

---

# Target Users

## AI Developers

Need to manage many providers.

Examples:

- OpenAI
- Anthropic
- Gemini
- Groq
- OpenRouter

---

## Local AI Users

Need to manage:

- Ollama
- LM Studio
- vLLM
- LocalAI

---

## AI Researchers

Need to quickly compare:

- Models
- Endpoints
- Performance
- Responses

---

## Power Users

Need one application instead of dozens of bookmarks.

---

# Project Principles

The application should always be:

Simple

Fast

Reliable

Mobile-first

Extensible

Beautiful

Provider agnostic

---

# Core Features

## Provider Management

- Add Provider
- Edit Provider
- Duplicate Provider
- Delete Provider
- Favourite Provider

---

## Endpoint Management

Store:

- Base URL
- API Key
- Organization ID
- Headers
- Timeout

---

## Model Management

- Fetch models automatically
- Manual model entry
- Save preferred model
- Refresh models

---

## Connection Testing

- Test endpoint
- Validate API key
- Display errors
- Display latency
- Save last successful test

---

## Integrated Chat

Chat directly with:

- Selected provider
- Selected model

Features:

- Markdown
- Streaming
- Copy response
- Clear chat
- Multiple chats (future)

---

## Settings

General application settings.

Theme

Storage

Defaults

Import

Export

About

---

# Supported Providers (Initial)

- OpenAI
- Anthropic
- Google Gemini
- OpenRouter
- Groq
- Azure OpenAI
- Ollama
- LM Studio
- vLLM
- OpenAI Compatible
- Custom

---

# Technology Stack

Frontend

- React
- Vite
- JavaScript

Libraries

- Puter.js

Storage

- Puter Storage
- Local cache

Styling

- Mobile-first responsive design

---

# Architecture

Provider Adapter Architecture

Each provider implements:

- validateConfiguration()
- fetchModels()
- testConnection()
- chat()

This allows adding new providers without modifying the rest of the application.

---

# Development Phases

## Phase 1

Project setup

Navigation

Provider CRUD

Storage

Fetch Models

Testing

Chat

Settings

---

## Phase 2

Conversation History

Folders

Templates

Import

Export

Provider Health

---

## Phase 3

Vision

Audio

Embeddings

Images

Prompt Library

Cloud Sync

Benchmarks

Analytics

---

# Success Criteria

Version 1 is complete when a user can:

- Add a provider
- Save provider
- Fetch models
- Select a model
- Test connection
- Chat with the provider
- Edit provider
- Duplicate provider
- Delete provider
- Import providers
- Export providers

without needing any backend server.

---

# Related Planning Documents

This document is the master project overview.

Supporting documents:

- context.md
- requirements.md
- design.md
- tasks.md
- important-info.md
- notes.md

All detailed information belongs in those documents.

This file should remain focused on the overall vision and roadmap.
---

# Build Status (Implementation Tracking)

> Last synced: July 2026. Source of truth: `todo.md` (generated from this plan) and the `src/` codebase.

## Progress by Milestone

| Milestone | Status | Notes |
|-----------|--------|-------|
| M1 Project Foundation | ✅ Done | React + Vite scaffold, path aliases, folder structure, global theme (dark/light), responsive + safe-area, bottom nav + routing + header. FAB not yet added. |
| M2 Provider Management | ✅ Done | ProviderService CRUD, duplicate, favourite, search, sort; full provider form (name/type/endpoint/key/orgId/headers/timeout/notes/validation); provider cards with status, last tested, model display, context menu. |
| M3 Model Management | ✅ Done | ModelService (add/edit/remove, validate + dedupe); ModelManager UI for fetched + manual models; fetch/parse/save/refresh wired on ProviderDetailsPage. |
| M4 Provider Testing | 🟡 Partial | Connection test (ping, validate key/model, latency, display results) works via adapters. Friendly error messages + network/timeout/endpoint error handling still to polish. |
| M5 Chat | ⬜ Not started | Provider/chat adapters have `chat()` stubs; ChatPage is a placeholder. |
| M6 Settings | 🟡 Partial | Theme, accent colour, chat temperature/max tokens implemented. Import/export JSON, backup/restore, about details pending. |
| M7 Import / Export | ⬜ Not started | |
| M8 UI Polish | ⬜ Not started | |
| M9 Testing | ⬜ Not started | |

## Architecture / Code Map

- `src/storage/StorageService.js` — Puter.js persistence with `localStorage` fallback.
- `src/providers/` — `BaseAdapter`, `OpenAICompatibleAdapter`, `AnthropicAdapter`, `GeminiAdapter`, `ProviderFactory`.
- `src/services/` — `ProviderService`, `ModelService`, `SettingsService`, `NotificationService`.
- `src/context/` — `AppContext`, `ThemeContext`, `ToastContext`.
- `src/components/` — common (Button, Field, Modal, StatusDot) + providers (Card, Menu, Form, ModelManager).
- `src/pages/` — Home, Providers, ProviderDetails, Settings, About, Chat (stub).
