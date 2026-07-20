# Database Schema

Project: Universal AI Endpoint Manager

Version: 1.0

Storage

Primary
- Puter Storage

Secondary
- Browser Local Storage (Cache Only)

Future
- Puter Cloud Sync

Storage Format
- JSON

---

# Data Model Overview

Application

├── Providers

├── Chats

├── Settings

├── Recent Activity

├── Imports

└── Metadata

---

# Provider Schema

```ts
Provider {
    id: string
    name: string
    providerType: string

    endpoint: string

    apiKey: string

    organizationId?: string

    apiVersion?: string

    deploymentName?: string

    headers: Header[]

    selectedModel: string

    availableModels: Model[]

    notes: string

    favourite: boolean

    enabled: boolean

    status: "online" | "offline" | "unknown"

    latency?: number

    lastTested?: string

    lastError?: string

    createdAt: string

    updatedAt: string
}
```

---

# Header Schema

```ts
Header {
    id: string

    key: string

    value: string

    enabled: boolean
}
```

---

# Model Schema

```ts
Model {
    id: string

    name: string

    ownedBy?: string

    contextWindow?: number

    supportsVision?: boolean

    supportsTools?: boolean

    supportsImages?: boolean

    supportsAudio?: boolean

    supportsStreaming?: boolean

    supportsReasoning?: boolean

    metadata?: object
}
```

---

# Chat Schema

```ts
Chat {
    id: string

    providerId: string

    modelId: string

    title: string

    systemPrompt: string

    createdAt: string

    updatedAt: string

    pinned: boolean

    archived: boolean

    messages: Message[]
}
```

---

# Message Schema

```ts
Message {
    id: string

    role: "system" | "user" | "assistant" | "tool"

    content: string

    timestamp: string

    latency?: number

    usage?: Usage

    error?: string
}
```

---

# Usage Schema

```ts
Usage {
    promptTokens: number

    completionTokens: number

    totalTokens: number

    estimatedCost?: number
}
```

---

# Settings Schema

```ts
Settings {
    theme: "light" | "dark" | "system"

    language: string

    accentColor: string

    defaultProviderId?: string

    defaultModel?: string

    autoFetchModels: boolean

    autoTestProviders: boolean

    markdown: boolean

    streaming: boolean

    temperature: number

    maxTokens: number

    developerMode: boolean
}
```

---

# Dashboard Schema

```ts
Dashboard {
    totalProviders: number

    totalModels: number

    lastProviderId?: string

    failedConnections: number

    favouriteProviderId?: string
}
```

---

# Import Schema

```ts
ImportFile {
    version: string

    exportedAt: string

    providers: Provider[]

    settings?: Settings
}
```

---

# Metadata Schema

```ts
Metadata {
    schemaVersion: number

    appVersion: string

    createdAt: string

    updatedAt: string
}
```

---

# Storage Layout

storage/

providers.json

settings.json

chats.json

metadata.json

cache/

---

# Storage Keys

providers

settings

chats

dashboard

metadata

cache.models

cache.status

---

# Relationships

Provider

↓

Models

↓

Chats

↓

Messages

---

# Future Collections

Folders

Tags

Prompt Library

Benchmarks

Plugins

MCP Servers

Workspaces

Templates

Request History

Response History

Usage Analytics

---

# Schema Versioning

Every schema change increments:

schemaVersion

Migration scripts should upgrade older storage automatically.

Never break existing user data.

---

# Validation Rules

Provider Name

Required

Endpoint

Valid URL

API Key

Optional for local providers

Model

Required

Provider Type

Required

Duplicate IDs

Not allowed

---

# Export Format

JSON

Pretty Printed

UTF-8

Future

Encrypted export

ZIP archive

---

# Migration Strategy

Future versions should include:

migrateV1()

migrateV2()

migrateV3()

Old data should always be upgraded automatically.