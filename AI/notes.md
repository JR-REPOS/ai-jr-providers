# Project Notes

Project: Universal AI Endpoint Manager

Version: Living Document

Purpose:
This document is a brainstorming notebook for ideas, research, implementation notes, feature requests and future improvements. Unlike the other planning documents, nothing in this file is considered final until moved into the appropriate planning document.

---

# Core Vision

Create the best mobile-first application for managing AI providers.

The application should become the "Swiss Army Knife" for AI developers.

It should make switching between AI providers effortless while remaining simple enough for beginners.

---

# Elevator Pitch

Universal AI Endpoint Manager allows users to:

• Save AI providers

• Test AI endpoints

• Fetch available models

• Chat with any configured provider

• Compare providers

• Organize configurations

• Import and export settings

All from one clean mobile-first application.

---

# Design Inspiration

Applications worth studying:

- ChatGPT Mobile
- Claude Mobile
- GitHub Mobile
- Linear
- Notion
- Apple Settings
- Raycast
- Cursor
- Open WebUI
- LibreChat
- OpenRouter Dashboard

Do not copy these applications directly.

Instead, borrow ideas that improve usability.

---

# UI Ideas

Provider cards with coloured status indicators.

Expandable provider details.

Floating Add button.

Swipe actions on provider cards.

Long press for multi-select.

Pull to refresh.

Bottom sheet forms.

Animated loading placeholders.

Quick search.

Filter chips.

Pinned favourites.

---

# Chat Ideas

Conversation history.

Rename chat.

Delete chat.

Duplicate chat.

Markdown rendering.

Syntax highlighting.

Copy code blocks.

Streaming responses.

Regenerate response.

Stop generation.

Token counter.

Estimated cost.

Latency display.

Temperature slider.

System prompt editor.

Prompt templates.

Future support for:

Images

Vision

Audio

Function Calling

Tool Calling

Reasoning Models

---

# Provider Ideas

Provider templates.

Import provider from URL.

QR code import/export.

Share provider.

Health monitoring.

Auto-test on startup.

Pinned providers.

Provider groups.

Provider folders.

Colour labels.

Tags.

Custom icons.

Provider logos.

---

# Supported Providers (Current Wishlist)

Cloud

- OpenAI
- Anthropic
- Google Gemini
- OpenRouter
- Groq
- Azure OpenAI
- Together AI
- Fireworks
- DeepSeek
- Cohere
- Mistral
- Perplexity
- xAI

Local

- Ollama
- LM Studio
- vLLM
- llama.cpp
- LocalAI
- Jan
- Text Generation WebUI

Generic

- OpenAI Compatible
- Custom Endpoint

---

# Future Features

Prompt Library

Conversation folders

Bookmarks

Pinned chats

Pinned providers

Workspace support

Cloud Sync

Benchmarking

Latency comparison

Cost tracking

Model comparison

Usage analytics

Prompt testing

Request replay

Request history

Response history

Model capability detection

Plugin marketplace

Extension system

---

# Developer Tools

Request inspector.

Response inspector.

HTTP log viewer.

Latency graph.

Network diagnostics.

Raw JSON viewer.

Copy request.

Copy response.

API explorer.

Model explorer.

---

# Import / Export Ideas

Export:

JSON

Encrypted JSON

ZIP package

Import:

JSON

Drag and drop

Clipboard

QR Code

URL

Future:

Import directly from other AI applications.

---

# Security Ideas

Encrypted provider storage.

Master password.

PIN lock.

Biometric unlock.

Auto-lock after inactivity.

Hide sensitive values in screenshots.

Secure export.

---

# Accessibility Ideas

Large text mode.

High contrast mode.

Reduced motion.

Screen reader optimisation.

Keyboard shortcuts.

Voice control.

---

# Nice-to-Have Features

Dark mode scheduling.

Custom accent colours.

Provider themes.

Dashboard widgets.

Statistics page.

Home screen shortcuts.

Pinned models.

Recent models.

Recently used prompts.

Favourite prompts.

---

# Stretch Goals

AI-powered provider setup.

Automatic provider detection.

Automatic endpoint validation.

Automatic model capability detection.

Automatic pricing lookup.

Automatic context window lookup.

Automatic provider documentation links.

Automatic changelog retrieval.

---

# Research Topics

Investigate:

- OpenAI-compatible API differences.
- Anthropic API behaviour.
- Gemini API support.
- Azure deployment handling.
- Ollama compatibility modes.
- LM Studio API updates.
- Puter.js storage APIs.
- Puter.js authentication.
- Puter.js AI integration.
- Browser security for API keys.
- Mobile performance optimisation.

---

# Open Questions

- Should providers support multiple API keys?
- Should a provider have multiple saved models?
- Should chats remember provider settings?
- Should users be able to favourite models?
- Should testing include streaming validation?
- Should provider templates be updateable from the internet?
- Should local providers be auto-discovered?
- Should chat history be stored per provider or globally?

---

# Ideas Parking Lot

Keep rough ideas here until they are evaluated.

Examples:

- MCP Server Manager
- AI Agent Manager
- Prompt Marketplace
- Shared Provider Library
- AI Workflow Builder
- AI Playground
- Model Performance Leaderboard
- AI Cost Calculator
- AI Capability Matrix
- AI Sandbox
- Local Network Scanner for Ollama/LM Studio

---

# Decisions Log

Record important project decisions here.

Example format:

## YYYY-MM-DD

Decision:

Reason:

Impact:

---

# Useful Resources

Puter.js Documentation

OpenAI API Documentation

Anthropic API Documentation

Google Gemini API Documentation

OpenRouter Documentation

Groq API Documentation

Azure OpenAI Documentation

Ollama Documentation

LM Studio Documentation

vLLM Documentation

---

# Release Ideas

Version 1

Universal Provider Manager

Version 2

Provider Intelligence

Version 3

AI Workspace

Version 4

Universal AI Toolkit

---

# Final Goal

The long-term goal is to make this application the most complete, easiest-to-use, mobile-first AI endpoint management tool available.

Every new feature should be evaluated against one question:

**Does this make managing and using AI providers simpler, faster, or more powerful for the user?**

If the answer is no, it probably does not belong in the project.