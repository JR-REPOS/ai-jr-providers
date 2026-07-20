# API Specification

Project: Universal AI Endpoint Manager

Version: 1.0

Purpose

This document defines the API specifications for every supported provider.

Each provider adapter must follow these specifications.

When adding a new provider, update this document first before implementing code.

---

# Standard Provider Interface

Every provider adapter should implement:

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

# Common Provider Object

{
    id,
    name,
    provider,
    endpoint,
    apiKey,
    organization,
    headers,
    selectedModel,
    models
}

---

# OpenAI

Provider Type

OpenAI

Authentication

Authorization: Bearer API_KEY

Base URL

https://api.openai.com/v1

Fetch Models

GET

/v1/models

Chat

POST

/v1/chat/completions

Streaming

Supported

Vision

Supported

Embeddings

Supported

Images

Supported

Audio

Supported

Notes

Reference implementation.

All OpenAI-compatible providers should inherit from this adapter whenever possible.

---

# OpenRouter

Authentication

Bearer Token

Endpoint

https://openrouter.ai/api/v1

Models

GET /models

Chat

POST /chat/completions

Streaming

Supported

OpenAI Compatible

Yes

Notes

Supports many third-party models.

---

# Groq

Authentication

Bearer Token

Endpoint

https://api.groq.com/openai/v1

OpenAI Compatible

Yes

Models

GET /models

Chat

POST /chat/completions

Streaming

Supported

---

# DeepSeek

Authentication

Bearer Token

OpenAI Compatible

Yes

---

# Together AI

Authentication

Bearer Token

OpenAI Compatible

Yes

---

# Fireworks AI

Authentication

Bearer Token

OpenAI Compatible

Yes

---

# Mistral

Authentication

Bearer Token

Models

GET /models

Chat

POST /chat/completions

Streaming

Supported

OpenAI Compatible

Partial

---

# Anthropic

Authentication

x-api-key

Required Header

anthropic-version

Fetch Models

Manual

Chat Endpoint

/messages

Streaming

Supported

OpenAI Compatible

No

Requires dedicated adapter.

---

# Google Gemini

Authentication

API Key

Endpoint

Google Generative Language API

OpenAI Compatible

No

Requires dedicated adapter.

Future

Support OpenAI-compatible Gemini endpoint if available.

---

# Azure OpenAI

Authentication

api-key

Requires

Deployment Name

API Version

Endpoint Format

https://RESOURCE.openai.azure.com/

OpenAI Compatible

Partial

Dedicated adapter required.

---

# Cohere

Dedicated adapter.

---

# Perplexity

OpenAI Compatible

Yes

---

# xAI

OpenAI Compatible

Yes

---

# Ollama

Authentication

None (default)

Default Endpoint

http://localhost:11434

API

/api/chat

OpenAI Mode

Supported

Models

/api/tags

or

/v1/models

Streaming

Supported

---

# LM Studio

Authentication

Optional

Default

http://localhost:1234

OpenAI Compatible

Yes

Models

GET /v1/models

Streaming

Supported

---

# LocalAI

OpenAI Compatible

Yes

---

# llama.cpp Server

OpenAI Compatible

Usually

Provider template should support custom endpoints.

---

# vLLM

OpenAI Compatible

Yes

---

# Generic OpenAI Compatible

Authentication

Bearer Token

Models

GET /v1/models

Chat

POST /v1/chat/completions

Streaming

Supported

Used whenever provider type is unknown.

---

# Provider Detection

Automatic detection should inspect

Hostname

Headers

Returned JSON

Known paths

Fallback

OpenAI Compatible

---

# Model Fetching

Preferred

GET /v1/models

Fallback

Manual model entry

Users should always be able to save providers even if model discovery fails.

---

# Test Connection

Preferred flow

Validate URL

↓

Validate Authentication

↓

Fetch Models

↓

Optional Chat Test

↓

Save Status

---

# Chat Request

Standard Request

System Prompt

Conversation

Model

Temperature

Max Tokens

Streaming

Provider adapters convert this standard request into provider-specific formats.

---

# Chat Response

Normalize every response into

{
    id,
    model,
    content,
    finishReason,
    usage,
    latency
}

Pages should never process raw provider responses.

---

# Error Normalization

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

Unknown

Unexpected Error

Display friendly messages.

---

# Future Capabilities Matrix

| Capability | OpenAI | Anthropic | Gemini | Ollama | LM Studio | OpenRouter |
|------------|---------|-----------|---------|---------|------------|------------|
| Chat | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Streaming | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Vision | ✓ | ✓ | ✓ | Future | Future | Depends |
| Images | ✓ | No | No | No | No | Depends |
| Audio | ✓ | No | No | No | No | Depends |
| Embeddings | ✓ | Future | Future | Depends | Depends | Depends |
| Tool Calling | ✓ | ✓ | ✓ | Future | Future | Depends |

---

# Adapter Rule

No page or component should know anything about provider-specific APIs.

Every provider must expose the same interface to the rest of the application.

This rule is mandatory.