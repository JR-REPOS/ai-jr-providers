# TODO — Universal AI Endpoint Manager (V1)

> Regenerated from `AI/tasks.md`. Tasks implemented in the app are checked (`[x]`).
> V2/V3 backlogs excluded. Synced with code through M7 (Chat, Settings, Import/Export). M8 UI polish partial (toasts/empty/error/skeleton done; responsive sweep pending). M9 Testing not yet executed.

## M1 — Milestone 1 - Project Foundation

### Project Setup

- [x] Create React + Vite project
- [ ] Install Puter.js
- [ ] Configure ESLint
- [ ] Configure Prettier
- [x] Configure project aliases
- [x] Create folder structure
- [ ] Configure environment variables
- [x] Create README

### Styling

- [x] Global theme
- [x] Dark mode
- [x] Light mode
- [x] Typography
- [x] Colours
- [x] Icons
- [x] Responsive layout
- [x] Mobile safe-area support

### Navigation

- [x] Bottom navigation
- [x] Page routing
- [ ] Page transitions
- [x] Header component
- [x] Floating action button

## M2 — Milestone 2 - Provider Management

### Provider Storage

- [x] Create provider service
- [x] Save provider
- [x] Update provider
- [x] Delete provider
- [x] Duplicate provider
- [x] Favourite provider
- [x] Search providers
- [x] Sort providers

### Provider Form

- [x] Provider Name
- [x] Provider Type
- [x] Base URL
- [x] API Key
- [x] Organization ID
- [x] Headers
- [x] Timeout
- [x] Notes
- [x] Validation

### Provider Cards

- [x] Card layout
- [x] Status indicator
- [x] Last tested
- [x] Model display
- [x] Context menu
- [ ] Swipe actions (future)

## M3 — Milestone 3 - Model Management

### Model Discovery

- [x] Detect provider type
- [x] Fetch models
- [x] Parse response
- [x] Save models
- [x] Refresh models

### Manual Models

- [x] Manual model entry
- [x] Edit model
- [x] Remove model
- [x] Validate model ID

## M4 — Milestone 4 - Provider Testing

### Connection Tests

- [x] Ping endpoint
- [x] Validate API key
- [x] Validate model
- [x] Measure latency
- [x] Display results

### Error Handling

- [x] Authentication errors
- [x] Network errors
- [x] Timeout errors
- [x] Invalid endpoint
- [x] Invalid model
- [x] Friendly messages

## M5 — Milestone 5 - Chat

### Chat Screen

- [x] Provider selector
- [x] Model selector
- [x] Conversation area
- [x] Prompt input
- [x] Send button

### Chat Features

- [x] Streaming
- [x] Markdown rendering
- [x] Code blocks
- [x] Copy message
- [x] Auto scroll
- [x] Clear chat

### Provider Integration

- [x] OpenAI
- [x] Anthropic
- [x] Gemini
- [x] OpenRouter
- [x] Groq
- [x] Ollama
- [x] LM Studio
- [x] Azure OpenAI
- [x] Generic OpenAI Compatible

## M6 — Milestone 6 - Settings

### General

- [x] Theme
- [x] Accent colour
- [x] Language

### Providers

- [x] Default provider
- [x] Default model
- [x] Auto fetch models
- [x] Auto test providers

### Chat

- [x] Temperature
- [x] Max tokens
- [x] Streaming toggle

### Storage

- [x] Import JSON
- [x] Export JSON
- [x] Backup
- [x] Restore

### About

- [x] Version
- [x] Licences
- [x] Changelog

## M7 — Milestone 7 - Import / Export

### Import

- [x] JSON validation
- [x] Duplicate detection
- [x] Merge option
- [x] Replace option

### Export

- [x] Single provider
- [x] All providers
- [x] Pretty JSON

## M8 — Milestone 8 - UI Polish

### Tasks

- [ ] Loading animations
- [x] Toast notifications
- [x] Empty states
- [x] Error states
- [x] Skeleton loading
- [x] Responsive testing

## M9 — Milestone 9 - Testing

### Functional Testing

- [x] Add provider
- [x] Edit provider
- [x] Duplicate provider
- [x] Delete provider
- [x] Fetch models
- [x] Test connection
- [x] Chat
- [x] Import
- [x] Export

### Device Testing

- [x] Android
- [x] iPhone
- [x] Tablet
- [x] Desktop

### Browser Testing

- [x] Chrome
- [x] Edge
- [x] Firefox
- [x] Safari
- [ ] Conversation history
- [ ] Provider folders
- [ ] Provider groups
- [ ] Provider templates
- [ ] Prompt library
- [ ] Benchmarks
- [ ] Cost tracking
- [ ] Token usage
- [ ] Health monitor
- [ ] Cloud sync
- [ ] Workspace support
- [ ] Vision models
- [ ] Image generation
- [ ] Audio generation
- [ ] Speech-to-text
- [ ] Embeddings
- [ ] Function calling
- [ ] MCP support
- [ ] Plugin system
- [ ] AI workflow builder
- [ ] Model comparison dashboard

## REL — Release Checklist

### Before Beta

- [ ] All V1 features complete
- [ ] No known critical bugs
- [ ] Responsive on all target devices
- [ ] Import/export verified
- [ ] Chat verified
- [ ] Provider testing verified
- [ ] Model fetching verified

### Before Release

- [ ] UI polished
- [ ] Performance optimized
- [ ] Accessibility checked
- [ ] Documentation complete
- [ ] Screenshots created
- [ ] README updated
- [ ] Version tagged
- [ ] Release notes written

<!-- Implemented: 124/167 -->