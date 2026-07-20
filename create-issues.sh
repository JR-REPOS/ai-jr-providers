#!/usr/bin/env bash
set -euo pipefail
REPO="${REPO:-JR-REPOS/ai-jr-providers}"
TMPD="$(pwd)/.issue_tmp"
mkdir -p "$TMPD"
trap 'rm -rf "$TMPD"' EXIT

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Project Setup
**Task:** Create React + Vite project

Source: `AI/tasks.md` (M1 / Project Setup).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Project Setup · Create React + Vite project' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Project Setup
**Task:** Install Puter.js

Source: `AI/tasks.md` (M1 / Project Setup).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Project Setup · Install Puter.js' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Project Setup
**Task:** Configure ESLint

Source: `AI/tasks.md` (M1 / Project Setup).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Project Setup · Configure ESLint' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Project Setup
**Task:** Configure Prettier

Source: `AI/tasks.md` (M1 / Project Setup).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Project Setup · Configure Prettier' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Project Setup
**Task:** Configure project aliases

Source: `AI/tasks.md` (M1 / Project Setup).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Project Setup · Configure project aliases' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Project Setup
**Task:** Create folder structure

Source: `AI/tasks.md` (M1 / Project Setup).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Project Setup · Create folder structure' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Project Setup
**Task:** Configure environment variables

Source: `AI/tasks.md` (M1 / Project Setup).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Project Setup · Configure environment variables' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Project Setup
**Task:** Create README

Source: `AI/tasks.md` (M1 / Project Setup).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Project Setup · Create README' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Styling
**Task:** Global theme

Source: `AI/tasks.md` (M1 / Styling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Styling · Global theme' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Styling
**Task:** Dark mode

Source: `AI/tasks.md` (M1 / Styling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Styling · Dark mode' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Styling
**Task:** Light mode

Source: `AI/tasks.md` (M1 / Styling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Styling · Light mode' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Styling
**Task:** Typography

Source: `AI/tasks.md` (M1 / Styling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Styling · Typography' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Styling
**Task:** Colours

Source: `AI/tasks.md` (M1 / Styling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Styling · Colours' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Styling
**Task:** Icons

Source: `AI/tasks.md` (M1 / Styling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Styling · Icons' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Styling
**Task:** Responsive layout

Source: `AI/tasks.md` (M1 / Styling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Styling · Responsive layout' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Styling
**Task:** Mobile safe-area support

Source: `AI/tasks.md` (M1 / Styling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Styling · Mobile safe-area support' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Navigation
**Task:** Bottom navigation

Source: `AI/tasks.md` (M1 / Navigation).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Navigation · Bottom navigation' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Navigation
**Task:** Page routing

Source: `AI/tasks.md` (M1 / Navigation).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Navigation · Page routing' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Navigation
**Task:** Page transitions

Source: `AI/tasks.md` (M1 / Navigation).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Navigation · Page transitions' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Navigation
**Task:** Header component

Source: `AI/tasks.md` (M1 / Navigation).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Navigation · Header component' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 1 - Project Foundation
**Area:** Navigation
**Task:** Floating action button

Source: `AI/tasks.md` (M1 / Navigation).
BODY_EOF
gh issue create --repo "$REPO" --title 'M1 · Navigation · Floating action button' --body-file "$TMPD/body.$$.txt" --label 'milestone-1'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Storage
**Task:** Create provider service

Source: `AI/tasks.md` (M2 / Provider Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Storage · Create provider service' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Storage
**Task:** Save provider

Source: `AI/tasks.md` (M2 / Provider Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Storage · Save provider' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Storage
**Task:** Update provider

Source: `AI/tasks.md` (M2 / Provider Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Storage · Update provider' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Storage
**Task:** Delete provider

Source: `AI/tasks.md` (M2 / Provider Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Storage · Delete provider' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Storage
**Task:** Duplicate provider

Source: `AI/tasks.md` (M2 / Provider Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Storage · Duplicate provider' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Storage
**Task:** Favourite provider

Source: `AI/tasks.md` (M2 / Provider Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Storage · Favourite provider' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Storage
**Task:** Search providers

Source: `AI/tasks.md` (M2 / Provider Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Storage · Search providers' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Storage
**Task:** Sort providers

Source: `AI/tasks.md` (M2 / Provider Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Storage · Sort providers' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Form
**Task:** Provider Name

Source: `AI/tasks.md` (M2 / Provider Form).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Form · Provider Name' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Form
**Task:** Provider Type

Source: `AI/tasks.md` (M2 / Provider Form).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Form · Provider Type' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Form
**Task:** Base URL

Source: `AI/tasks.md` (M2 / Provider Form).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Form · Base URL' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Form
**Task:** API Key

Source: `AI/tasks.md` (M2 / Provider Form).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Form · API Key' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Form
**Task:** Organization ID

Source: `AI/tasks.md` (M2 / Provider Form).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Form · Organization ID' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Form
**Task:** Headers

Source: `AI/tasks.md` (M2 / Provider Form).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Form · Headers' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Form
**Task:** Timeout

Source: `AI/tasks.md` (M2 / Provider Form).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Form · Timeout' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Form
**Task:** Notes

Source: `AI/tasks.md` (M2 / Provider Form).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Form · Notes' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Form
**Task:** Validation

Source: `AI/tasks.md` (M2 / Provider Form).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Form · Validation' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Cards
**Task:** Card layout

Source: `AI/tasks.md` (M2 / Provider Cards).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Cards · Card layout' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Cards
**Task:** Status indicator

Source: `AI/tasks.md` (M2 / Provider Cards).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Cards · Status indicator' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Cards
**Task:** Last tested

Source: `AI/tasks.md` (M2 / Provider Cards).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Cards · Last tested' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Cards
**Task:** Model display

Source: `AI/tasks.md` (M2 / Provider Cards).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Cards · Model display' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Cards
**Task:** Context menu

Source: `AI/tasks.md` (M2 / Provider Cards).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Cards · Context menu' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 2 - Provider Management
**Area:** Provider Cards
**Task:** Swipe actions (future)

Source: `AI/tasks.md` (M2 / Provider Cards).
BODY_EOF
gh issue create --repo "$REPO" --title 'M2 · Provider Cards · Swipe actions (future)' --body-file "$TMPD/body.$$.txt" --label 'milestone-2'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 3 - Model Management
**Area:** Model Discovery
**Task:** Detect provider type

Source: `AI/tasks.md` (M3 / Model Discovery).
BODY_EOF
gh issue create --repo "$REPO" --title 'M3 · Model Discovery · Detect provider type' --body-file "$TMPD/body.$$.txt" --label 'milestone-3'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 3 - Model Management
**Area:** Model Discovery
**Task:** Fetch models

Source: `AI/tasks.md` (M3 / Model Discovery).
BODY_EOF
gh issue create --repo "$REPO" --title 'M3 · Model Discovery · Fetch models' --body-file "$TMPD/body.$$.txt" --label 'milestone-3'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 3 - Model Management
**Area:** Model Discovery
**Task:** Parse response

Source: `AI/tasks.md` (M3 / Model Discovery).
BODY_EOF
gh issue create --repo "$REPO" --title 'M3 · Model Discovery · Parse response' --body-file "$TMPD/body.$$.txt" --label 'milestone-3'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 3 - Model Management
**Area:** Model Discovery
**Task:** Save models

Source: `AI/tasks.md` (M3 / Model Discovery).
BODY_EOF
gh issue create --repo "$REPO" --title 'M3 · Model Discovery · Save models' --body-file "$TMPD/body.$$.txt" --label 'milestone-3'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 3 - Model Management
**Area:** Model Discovery
**Task:** Refresh models

Source: `AI/tasks.md` (M3 / Model Discovery).
BODY_EOF
gh issue create --repo "$REPO" --title 'M3 · Model Discovery · Refresh models' --body-file "$TMPD/body.$$.txt" --label 'milestone-3'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 3 - Model Management
**Area:** Manual Models
**Task:** Manual model entry

Source: `AI/tasks.md` (M3 / Manual Models).
BODY_EOF
gh issue create --repo "$REPO" --title 'M3 · Manual Models · Manual model entry' --body-file "$TMPD/body.$$.txt" --label 'milestone-3'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 3 - Model Management
**Area:** Manual Models
**Task:** Edit model

Source: `AI/tasks.md` (M3 / Manual Models).
BODY_EOF
gh issue create --repo "$REPO" --title 'M3 · Manual Models · Edit model' --body-file "$TMPD/body.$$.txt" --label 'milestone-3'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 3 - Model Management
**Area:** Manual Models
**Task:** Remove model

Source: `AI/tasks.md` (M3 / Manual Models).
BODY_EOF
gh issue create --repo "$REPO" --title 'M3 · Manual Models · Remove model' --body-file "$TMPD/body.$$.txt" --label 'milestone-3'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 3 - Model Management
**Area:** Manual Models
**Task:** Validate model ID

Source: `AI/tasks.md` (M3 / Manual Models).
BODY_EOF
gh issue create --repo "$REPO" --title 'M3 · Manual Models · Validate model ID' --body-file "$TMPD/body.$$.txt" --label 'milestone-3'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 4 - Provider Testing
**Area:** Connection Tests
**Task:** Ping endpoint

Source: `AI/tasks.md` (M4 / Connection Tests).
BODY_EOF
gh issue create --repo "$REPO" --title 'M4 · Connection Tests · Ping endpoint' --body-file "$TMPD/body.$$.txt" --label 'milestone-4'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 4 - Provider Testing
**Area:** Connection Tests
**Task:** Validate API key

Source: `AI/tasks.md` (M4 / Connection Tests).
BODY_EOF
gh issue create --repo "$REPO" --title 'M4 · Connection Tests · Validate API key' --body-file "$TMPD/body.$$.txt" --label 'milestone-4'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 4 - Provider Testing
**Area:** Connection Tests
**Task:** Validate model

Source: `AI/tasks.md` (M4 / Connection Tests).
BODY_EOF
gh issue create --repo "$REPO" --title 'M4 · Connection Tests · Validate model' --body-file "$TMPD/body.$$.txt" --label 'milestone-4'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 4 - Provider Testing
**Area:** Connection Tests
**Task:** Measure latency

Source: `AI/tasks.md` (M4 / Connection Tests).
BODY_EOF
gh issue create --repo "$REPO" --title 'M4 · Connection Tests · Measure latency' --body-file "$TMPD/body.$$.txt" --label 'milestone-4'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 4 - Provider Testing
**Area:** Connection Tests
**Task:** Display results

Source: `AI/tasks.md` (M4 / Connection Tests).
BODY_EOF
gh issue create --repo "$REPO" --title 'M4 · Connection Tests · Display results' --body-file "$TMPD/body.$$.txt" --label 'milestone-4'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 4 - Provider Testing
**Area:** Error Handling
**Task:** Authentication errors

Source: `AI/tasks.md` (M4 / Error Handling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M4 · Error Handling · Authentication errors' --body-file "$TMPD/body.$$.txt" --label 'milestone-4'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 4 - Provider Testing
**Area:** Error Handling
**Task:** Network errors

Source: `AI/tasks.md` (M4 / Error Handling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M4 · Error Handling · Network errors' --body-file "$TMPD/body.$$.txt" --label 'milestone-4'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 4 - Provider Testing
**Area:** Error Handling
**Task:** Timeout errors

Source: `AI/tasks.md` (M4 / Error Handling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M4 · Error Handling · Timeout errors' --body-file "$TMPD/body.$$.txt" --label 'milestone-4'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 4 - Provider Testing
**Area:** Error Handling
**Task:** Invalid endpoint

Source: `AI/tasks.md` (M4 / Error Handling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M4 · Error Handling · Invalid endpoint' --body-file "$TMPD/body.$$.txt" --label 'milestone-4'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 4 - Provider Testing
**Area:** Error Handling
**Task:** Invalid model

Source: `AI/tasks.md` (M4 / Error Handling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M4 · Error Handling · Invalid model' --body-file "$TMPD/body.$$.txt" --label 'milestone-4'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 4 - Provider Testing
**Area:** Error Handling
**Task:** Friendly messages

Source: `AI/tasks.md` (M4 / Error Handling).
BODY_EOF
gh issue create --repo "$REPO" --title 'M4 · Error Handling · Friendly messages' --body-file "$TMPD/body.$$.txt" --label 'milestone-4'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Chat Screen
**Task:** Provider selector

Source: `AI/tasks.md` (M5 / Chat Screen).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Chat Screen · Provider selector' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Chat Screen
**Task:** Model selector

Source: `AI/tasks.md` (M5 / Chat Screen).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Chat Screen · Model selector' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Chat Screen
**Task:** Conversation area

Source: `AI/tasks.md` (M5 / Chat Screen).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Chat Screen · Conversation area' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Chat Screen
**Task:** Prompt input

Source: `AI/tasks.md` (M5 / Chat Screen).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Chat Screen · Prompt input' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Chat Screen
**Task:** Send button

Source: `AI/tasks.md` (M5 / Chat Screen).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Chat Screen · Send button' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Chat Features
**Task:** Streaming

Source: `AI/tasks.md` (M5 / Chat Features).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Chat Features · Streaming' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Chat Features
**Task:** Markdown rendering

Source: `AI/tasks.md` (M5 / Chat Features).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Chat Features · Markdown rendering' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Chat Features
**Task:** Code blocks

Source: `AI/tasks.md` (M5 / Chat Features).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Chat Features · Code blocks' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Chat Features
**Task:** Copy message

Source: `AI/tasks.md` (M5 / Chat Features).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Chat Features · Copy message' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Chat Features
**Task:** Auto scroll

Source: `AI/tasks.md` (M5 / Chat Features).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Chat Features · Auto scroll' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Chat Features
**Task:** Clear chat

Source: `AI/tasks.md` (M5 / Chat Features).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Chat Features · Clear chat' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Provider Integration
**Task:** OpenAI

Source: `AI/tasks.md` (M5 / Provider Integration).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Provider Integration · OpenAI' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Provider Integration
**Task:** Anthropic

Source: `AI/tasks.md` (M5 / Provider Integration).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Provider Integration · Anthropic' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Provider Integration
**Task:** Gemini

Source: `AI/tasks.md` (M5 / Provider Integration).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Provider Integration · Gemini' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Provider Integration
**Task:** OpenRouter

Source: `AI/tasks.md` (M5 / Provider Integration).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Provider Integration · OpenRouter' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Provider Integration
**Task:** Groq

Source: `AI/tasks.md` (M5 / Provider Integration).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Provider Integration · Groq' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Provider Integration
**Task:** Ollama

Source: `AI/tasks.md` (M5 / Provider Integration).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Provider Integration · Ollama' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Provider Integration
**Task:** LM Studio

Source: `AI/tasks.md` (M5 / Provider Integration).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Provider Integration · LM Studio' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Provider Integration
**Task:** Azure OpenAI

Source: `AI/tasks.md` (M5 / Provider Integration).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Provider Integration · Azure OpenAI' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 5 - Chat
**Area:** Provider Integration
**Task:** Generic OpenAI Compatible

Source: `AI/tasks.md` (M5 / Provider Integration).
BODY_EOF
gh issue create --repo "$REPO" --title 'M5 · Provider Integration · Generic OpenAI Compatible' --body-file "$TMPD/body.$$.txt" --label 'milestone-5'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** General
**Task:** Theme

Source: `AI/tasks.md` (M6 / General).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · General · Theme' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** General
**Task:** Accent colour

Source: `AI/tasks.md` (M6 / General).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · General · Accent colour' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** General
**Task:** Language

Source: `AI/tasks.md` (M6 / General).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · General · Language' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** Providers
**Task:** Default provider

Source: `AI/tasks.md` (M6 / Providers).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · Providers · Default provider' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** Providers
**Task:** Default model

Source: `AI/tasks.md` (M6 / Providers).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · Providers · Default model' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** Providers
**Task:** Auto fetch models

Source: `AI/tasks.md` (M6 / Providers).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · Providers · Auto fetch models' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** Providers
**Task:** Auto test providers

Source: `AI/tasks.md` (M6 / Providers).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · Providers · Auto test providers' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** Chat
**Task:** Temperature

Source: `AI/tasks.md` (M6 / Chat).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · Chat · Temperature' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** Chat
**Task:** Max tokens

Source: `AI/tasks.md` (M6 / Chat).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · Chat · Max tokens' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** Chat
**Task:** Streaming toggle

Source: `AI/tasks.md` (M6 / Chat).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · Chat · Streaming toggle' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** Storage
**Task:** Import JSON

Source: `AI/tasks.md` (M6 / Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · Storage · Import JSON' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** Storage
**Task:** Export JSON

Source: `AI/tasks.md` (M6 / Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · Storage · Export JSON' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** Storage
**Task:** Backup

Source: `AI/tasks.md` (M6 / Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · Storage · Backup' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** Storage
**Task:** Restore

Source: `AI/tasks.md` (M6 / Storage).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · Storage · Restore' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** About
**Task:** Version

Source: `AI/tasks.md` (M6 / About).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · About · Version' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** About
**Task:** Licences

Source: `AI/tasks.md` (M6 / About).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · About · Licences' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 6 - Settings
**Area:** About
**Task:** Changelog

Source: `AI/tasks.md` (M6 / About).
BODY_EOF
gh issue create --repo "$REPO" --title 'M6 · About · Changelog' --body-file "$TMPD/body.$$.txt" --label 'milestone-6'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 7 - Import / Export
**Area:** Import
**Task:** JSON validation

Source: `AI/tasks.md` (M7 / Import).
BODY_EOF
gh issue create --repo "$REPO" --title 'M7 · Import · JSON validation' --body-file "$TMPD/body.$$.txt" --label 'milestone-7'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 7 - Import / Export
**Area:** Import
**Task:** Duplicate detection

Source: `AI/tasks.md` (M7 / Import).
BODY_EOF
gh issue create --repo "$REPO" --title 'M7 · Import · Duplicate detection' --body-file "$TMPD/body.$$.txt" --label 'milestone-7'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 7 - Import / Export
**Area:** Import
**Task:** Merge option

Source: `AI/tasks.md` (M7 / Import).
BODY_EOF
gh issue create --repo "$REPO" --title 'M7 · Import · Merge option' --body-file "$TMPD/body.$$.txt" --label 'milestone-7'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 7 - Import / Export
**Area:** Import
**Task:** Replace option

Source: `AI/tasks.md` (M7 / Import).
BODY_EOF
gh issue create --repo "$REPO" --title 'M7 · Import · Replace option' --body-file "$TMPD/body.$$.txt" --label 'milestone-7'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 7 - Import / Export
**Area:** Export
**Task:** Single provider

Source: `AI/tasks.md` (M7 / Export).
BODY_EOF
gh issue create --repo "$REPO" --title 'M7 · Export · Single provider' --body-file "$TMPD/body.$$.txt" --label 'milestone-7'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 7 - Import / Export
**Area:** Export
**Task:** All providers

Source: `AI/tasks.md` (M7 / Export).
BODY_EOF
gh issue create --repo "$REPO" --title 'M7 · Export · All providers' --body-file "$TMPD/body.$$.txt" --label 'milestone-7'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 7 - Import / Export
**Area:** Export
**Task:** Pretty JSON

Source: `AI/tasks.md` (M7 / Export).
BODY_EOF
gh issue create --repo "$REPO" --title 'M7 · Export · Pretty JSON' --body-file "$TMPD/body.$$.txt" --label 'milestone-7'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 8 - UI Polish
**Area:** Tasks
**Task:** Loading animations

Source: `AI/tasks.md` (M8 / Tasks).
BODY_EOF
gh issue create --repo "$REPO" --title 'M8 · Tasks · Loading animations' --body-file "$TMPD/body.$$.txt" --label 'milestone-8'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 8 - UI Polish
**Area:** Tasks
**Task:** Toast notifications

Source: `AI/tasks.md` (M8 / Tasks).
BODY_EOF
gh issue create --repo "$REPO" --title 'M8 · Tasks · Toast notifications' --body-file "$TMPD/body.$$.txt" --label 'milestone-8'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 8 - UI Polish
**Area:** Tasks
**Task:** Empty states

Source: `AI/tasks.md` (M8 / Tasks).
BODY_EOF
gh issue create --repo "$REPO" --title 'M8 · Tasks · Empty states' --body-file "$TMPD/body.$$.txt" --label 'milestone-8'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 8 - UI Polish
**Area:** Tasks
**Task:** Error states

Source: `AI/tasks.md` (M8 / Tasks).
BODY_EOF
gh issue create --repo "$REPO" --title 'M8 · Tasks · Error states' --body-file "$TMPD/body.$$.txt" --label 'milestone-8'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 8 - UI Polish
**Area:** Tasks
**Task:** Skeleton loading

Source: `AI/tasks.md` (M8 / Tasks).
BODY_EOF
gh issue create --repo "$REPO" --title 'M8 · Tasks · Skeleton loading' --body-file "$TMPD/body.$$.txt" --label 'milestone-8'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 8 - UI Polish
**Area:** Tasks
**Task:** Responsive testing

Source: `AI/tasks.md` (M8 / Tasks).
BODY_EOF
gh issue create --repo "$REPO" --title 'M8 · Tasks · Responsive testing' --body-file "$TMPD/body.$$.txt" --label 'milestone-8'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Functional Testing
**Task:** Add provider

Source: `AI/tasks.md` (M9 / Functional Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Functional Testing · Add provider' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Functional Testing
**Task:** Edit provider

Source: `AI/tasks.md` (M9 / Functional Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Functional Testing · Edit provider' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Functional Testing
**Task:** Duplicate provider

Source: `AI/tasks.md` (M9 / Functional Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Functional Testing · Duplicate provider' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Functional Testing
**Task:** Delete provider

Source: `AI/tasks.md` (M9 / Functional Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Functional Testing · Delete provider' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Functional Testing
**Task:** Fetch models

Source: `AI/tasks.md` (M9 / Functional Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Functional Testing · Fetch models' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Functional Testing
**Task:** Test connection

Source: `AI/tasks.md` (M9 / Functional Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Functional Testing · Test connection' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Functional Testing
**Task:** Chat

Source: `AI/tasks.md` (M9 / Functional Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Functional Testing · Chat' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Functional Testing
**Task:** Import

Source: `AI/tasks.md` (M9 / Functional Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Functional Testing · Import' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Functional Testing
**Task:** Export

Source: `AI/tasks.md` (M9 / Functional Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Functional Testing · Export' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Device Testing
**Task:** Android

Source: `AI/tasks.md` (M9 / Device Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Device Testing · Android' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Device Testing
**Task:** iPhone

Source: `AI/tasks.md` (M9 / Device Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Device Testing · iPhone' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Device Testing
**Task:** Tablet

Source: `AI/tasks.md` (M9 / Device Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Device Testing · Tablet' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Device Testing
**Task:** Desktop

Source: `AI/tasks.md` (M9 / Device Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Device Testing · Desktop' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Chrome

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Chrome' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Edge

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Edge' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Firefox

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Firefox' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Safari

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Safari' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Conversation history

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Conversation history' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Provider folders

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Provider folders' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Provider groups

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Provider groups' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Provider templates

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Provider templates' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Prompt library

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Prompt library' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Benchmarks

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Benchmarks' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Cost tracking

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Cost tracking' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Token usage

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Token usage' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Health monitor

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Health monitor' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Cloud sync

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Cloud sync' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Workspace support

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Workspace support' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Vision models

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Vision models' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Image generation

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Image generation' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Audio generation

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Audio generation' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Speech-to-text

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Speech-to-text' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Embeddings

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Embeddings' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Function calling

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Function calling' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** MCP support

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · MCP support' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Plugin system

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Plugin system' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** AI workflow builder

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · AI workflow builder' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Milestone 9 - Testing
**Area:** Browser Testing
**Task:** Model comparison dashboard

Source: `AI/tasks.md` (M9 / Browser Testing).
BODY_EOF
gh issue create --repo "$REPO" --title 'M9 · Browser Testing · Model comparison dashboard' --body-file "$TMPD/body.$$.txt" --label 'milestone-9'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Beta
**Task:** All V1 features complete

Source: `AI/tasks.md` (REL / Before Beta).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Beta · All V1 features complete' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Beta
**Task:** No known critical bugs

Source: `AI/tasks.md` (REL / Before Beta).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Beta · No known critical bugs' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Beta
**Task:** Responsive on all target devices

Source: `AI/tasks.md` (REL / Before Beta).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Beta · Responsive on all target devices' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Beta
**Task:** Import/export verified

Source: `AI/tasks.md` (REL / Before Beta).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Beta · Import/export verified' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Beta
**Task:** Chat verified

Source: `AI/tasks.md` (REL / Before Beta).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Beta · Chat verified' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Beta
**Task:** Provider testing verified

Source: `AI/tasks.md` (REL / Before Beta).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Beta · Provider testing verified' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Beta
**Task:** Model fetching verified

Source: `AI/tasks.md` (REL / Before Beta).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Beta · Model fetching verified' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Release
**Task:** UI polished

Source: `AI/tasks.md` (REL / Before Release).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Release · UI polished' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Release
**Task:** Performance optimized

Source: `AI/tasks.md` (REL / Before Release).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Release · Performance optimized' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Release
**Task:** Accessibility checked

Source: `AI/tasks.md` (REL / Before Release).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Release · Accessibility checked' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Release
**Task:** Documentation complete

Source: `AI/tasks.md` (REL / Before Release).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Release · Documentation complete' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Release
**Task:** Screenshots created

Source: `AI/tasks.md` (REL / Before Release).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Release · Screenshots created' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Release
**Task:** README updated

Source: `AI/tasks.md` (REL / Before Release).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Release · README updated' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Release
**Task:** Version tagged

Source: `AI/tasks.md` (REL / Before Release).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Release · Version tagged' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

cat > "$TMPD/body.$$.txt" <<'BODY_EOF'
**Milestone:** Release Checklist
**Area:** Before Release
**Task:** Release notes written

Source: `AI/tasks.md` (REL / Before Release).
BODY_EOF
gh issue create --repo "$REPO" --title 'REL · Before Release · Release notes written' --body-file "$TMPD/body.$$.txt" --label 'release-checklist'

