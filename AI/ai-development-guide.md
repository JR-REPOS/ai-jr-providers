# AI Development Guide

Project: Universal AI Endpoint Manager

Version: 1.0

Status: Living Document

---

# Purpose

This document defines how AI assistants should contribute to this project.

It exists to ensure consistent architecture, coding style, and implementation quality across all development sessions.

Every AI assistant working on this project should read this document before generating code.

---

# Project Summary

Universal AI Endpoint Manager is a mobile-first React + Vite web application built with Puter.js.

Its purpose is to allow users to:

• Manage AI providers

• Save endpoints

• Store API keys

• Fetch available models

• Test providers

• Chat with providers

• Import and export configurations

The project should remain backendless whenever possible.

---

# Primary Goals

Every change should improve one or more of:

Usability

Performance

Maintainability

Scalability

Readability

Extensibility

---

# Golden Rules

Never duplicate code.

Never hardcode provider logic inside UI.

Always use services.

Always use provider adapters.

Prefer reusable components.

Prefer composition over inheritance.

Keep files small.

Keep functions focused.

Write readable code.

---

# Architecture Rules

Pages

↓

Services

↓

Provider Adapters

↓

HTTP

Never bypass layers.

---

# Folder Responsibilities

pages/

Only page layout and page logic.

components/

Reusable UI.

services/

Business logic.

providers/

Provider-specific implementations.

utils/

Pure helper functions.

storage/

Persistence.

hooks/

Reusable hooks.

styles/

Styling only.

---

# Provider Rules

Every provider must expose:

validateConfiguration()

fetchModels()

testConnection()

chat()

Optional

streamChat()

vision()

embeddings()

images()

audio()

toolCalling()

---

# UI Rules

Mobile first.

Large touch targets.

Simple forms.

Consistent spacing.

No clutter.

Dark mode supported.

Responsive by default.

---

# Component Rules

Components should:

Do one thing.

Receive props.

Avoid business logic.

Remain reusable.

Be easy to test.

Maximum recommended size:

250 lines.

Split larger components.

---

# Service Rules

Services:

Contain business logic.

Should never render UI.

Should never manipulate DOM.

Return normalized results.

---

# Provider Adapter Rules

Adapters:

Translate application requests into provider-specific requests.

Normalize provider responses.

Normalize provider errors.

Never expose provider-specific response formats.

---

# Error Handling

Never crash the UI.

Always catch errors.

Return friendly messages.

Provide retry options where appropriate.

Never expose raw stack traces.

---

# API Keys

Never log them.

Never print them.

Never commit them.

Always mask them.

Allow reveal only on user action.

---

# State Management

Keep global state minimal.

Prefer local component state.

Only store global data that multiple pages require.

---

# Performance

Lazy load pages.

Memoize expensive calculations.

Avoid unnecessary renders.

Keep bundle size small.

Prefer async loading.

---

# Accessibility

Keyboard accessible.

Screen reader friendly.

Visible focus states.

High contrast.

Large buttons.

---

# Code Style

Use descriptive names.

Avoid abbreviations.

Prefer early returns.

Prefer const.

Avoid nested conditionals.

Keep functions under 50 lines where practical.

---

# Naming Conventions

Components

PascalCase

ProviderCard.jsx

Services

camelCase

providerService.js

Hooks

useSomething.js

Utilities

camelCase

validator.js

Constants

UPPER_CASE

---

# Comments

Explain why.

Avoid explaining obvious code.

Example

// Normalize provider responses into a common format

Good.

Example

// Increment counter

Bad.

---

# Imports

External libraries

↓

Internal libraries

↓

Components

↓

Services

↓

Utilities

↓

Styles

Keep imports organized.

---

# Git Commits

Examples

feat: add provider duplication

fix: resolve model fetch timeout

refactor: simplify provider factory

docs: update API specification

style: improve provider cards

---

# Pull Request Checklist

□ Builds successfully

□ No console errors

□ Responsive

□ Dark mode works

□ Loading states added

□ Error states added

□ Tested manually

□ Documentation updated

---

# Definition of Done

A task is complete only if:

✓ Code compiles

✓ UI works

✓ Mobile tested

✓ Errors handled

✓ Loading handled

✓ Documentation updated

✓ No regressions

---

# AI Prompting Guidelines

When asking an AI assistant to implement features:

Provide:

Relevant planning documents

Target files

Expected behaviour

Constraints

Acceptance criteria

Avoid asking for large unrelated changes in one prompt.

Prefer:

One feature

↓

One implementation

↓

One review

↓

One refinement

---

# Preferred Development Order

1. Project setup

2. Layout

3. Navigation

4. Storage

5. Provider CRUD

6. Provider adapters

7. Model fetching

8. Provider testing

9. Chat

10. Settings

11. Import / Export

12. UI polish

13. Testing

---

# Long-Term Vision

The project should evolve into the most complete open, mobile-first AI Provider Manager available.

It should eventually support:

• 50+ providers

• Local LLMs

• Cloud providers

• MCP servers

• Prompt library

• Benchmarking

• AI workflows

• Agent testing

• Plugin ecosystem

without requiring major architectural changes.

---

# Final Principle

When in doubt, optimize for maintainability.

Code is read far more often than it is written.

Every implementation should make the next feature easier—not harder—to build.