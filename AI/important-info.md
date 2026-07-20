# Important Information

Project: Universal AI Endpoint Manager

Version: 1.0

This document contains critical architectural decisions, implementation notes, provider quirks, and development rules that should always be followed.

---

# Golden Rule

Never hardcode provider-specific logic directly into pages or UI components.

All provider-specific behavior belongs in Provider Adapters.

---

# Primary Architecture

The application consists of four primary layers.

UI

↓

Application Services

↓

Provider Adapters

↓

AI Provider APIs

Pages should never communicate directly with external APIs.

---

# Provider Adapter Pattern

Every provider adapter must implement the same interface.

Required methods

validateConfiguration()

fetchModels()

testConnection()

chat()

Optional methods

streamChat()

vision()

embeddings()

imageGeneration()

audio()

toolCalling()

Future provider support should only require adding a new adapter.

---

# Storage

Primary

Puter Storage

Secondary

Browser Local Storage

Cache only

Future

Encrypted Cloud Sync

Never rely solely on browser local storage.

---

# API Keys

Rules

Never display API keys by default.

Always mask keys.

Allow temporary reveal.

Never log API keys.

Never include keys in debug output.

Never include keys in exported logs.

Future

Encrypted storage.

PIN lock.

Biometric unlock.

---

# Supported Authentication

Bearer Token

Authorization Header

x-api-key

Custom Header

Organization ID

Azure API Version

Provider adapters should handle authentication internally.

---

# OpenAI Compatible APIs

Most providers support

GET /v1/models

POST /v1/chat/completions

Examples

OpenRouter

Groq

DeepSeek

Together AI

Fireworks

LM Studio

LocalAI

vLLM

Ollama (OpenAI mode)

These should use a shared OpenAI-compatible adapter whenever possible.

---

# Provider Differences

OpenAI

Standard API.

Reference implementation.

---

Anthropic

Different endpoint.

Different request format.

Requires dedicated adapter.

---

Gemini

Different endpoint.

Different request structure.

Requires dedicated adapter.

---

Azure OpenAI

Requires

Deployment Name

API Version

Azure endpoint format

Not identical to OpenAI.

---

Ollama

May expose

/api/chat

or

OpenAI compatible endpoint.

Support both.

---

LM Studio

Often runs locally.

Typically

http://localhost:1234

Supports OpenAI compatibility.

---

vLLM

Usually OpenAI compatible.

---

Custom Providers

Always allow:

Custom endpoint

Custom headers

Manual model entry

---

# Fetch Models

Preferred endpoint

GET /v1/models

If unsupported

Allow manual model entry.

Never prevent users from saving a provider because model discovery failed.

---

# Provider Detection

Attempt automatic detection.

Possible indicators

Hostname

Headers

Returned JSON

Known paths

If detection fails

Treat as OpenAI Compatible.

---

# Chat

Prefer streaming.

Fallback to standard response.

Streaming should never block UI interaction.

---

# Error Handling

Normalize provider errors.

Examples

401

Invalid API Key

403

Access Denied

404

Endpoint Not Found

408

Timeout

429

Rate Limited

500

Provider Error

Network Error

Offline

Show friendly messages.

Avoid exposing raw JSON.

---

# Validation

Before saving a provider

Validate

Name

Endpoint

API Key (optional for local providers)

Model

Provider Type

Prevent invalid URLs.

Trim whitespace.

---

# Import / Export

Export format

Readable JSON

Future

Encrypted export

Support importing from previous versions where possible.

---

# Performance Targets

Application launch

<2 seconds

Provider list

Instant

Settings

Instant

Navigation

Instant

Model fetch

<5 seconds

Chat startup

<1 second

---

# Mobile UX

Always design mobile first.

Large buttons.

Bottom navigation.

Minimal typing.

Large touch targets.

Safe-area support.

One-handed operation.

---

# Component Rules

Components must be

Reusable

Independent

Small

Stateless where possible

Business logic belongs in services.

---

# File Structure

pages/

components/

services/

providers/

hooks/

utils/

styles/

assets/

plan/

Avoid mixing concerns.

---

# Logging

Developer mode only.

Never log

API Keys

Authorization headers

Sensitive user data

Production logging should be minimal.

---

# Future Features

Conversation History

Prompt Library

Benchmarks

Vision

Audio

Embeddings

Function Calling

Provider Health Monitor

Cloud Sync

Plugin System

Workspace Support

MCP Testing

Agent Testing

---

# Puter.js Notes

Puter.js is the primary platform for this application.

Use Puter services whenever practical instead of introducing unnecessary backend infrastructure.

Potential integrations include:

- Authentication
- Storage
- Key-value storage
- AI services
- Filesystem access
- Cloud synchronization (future)

Keep the application backendless whenever possible.

---

# Development Rules

✓ Keep code modular.

✓ Prefer composition over duplication.

✓ Mobile-first always.

✓ Never break provider abstraction.

✓ UI should remain provider agnostic.

✓ Validate before saving.

✓ Never lose user data.

✓ Every feature should work offline where practical.

✓ Design for future expansion without rewriting core architecture.

---

# Definition of Done

A feature is considered complete only when:

- It works on mobile and desktop.
- It has been manually tested.
- Error states are handled.
- Loading states are implemented.
- The UI is responsive.
- The implementation follows the provider adapter architecture.
- The code is documented where necessary.
- No sensitive information is exposed.
- It does not introduce regressions.

If any of these conditions are not met, the feature is not considered complete.