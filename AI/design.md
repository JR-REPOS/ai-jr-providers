# UI / UX Design Specification

Project: Universal AI Endpoint Manager

Version: 1.0

Design Style:
Modern • Mobile First • Clean • Fast • Native Feeling

---

# Design Goals

The application should feel like a native mobile application rather than a website.

Primary design goals:

• Fast
• Clean
• Modern
• Easy to navigate
• One-handed operation
• Minimal typing
• Low cognitive load

The user should be able to perform common tasks in only a few taps.

---

# Design Principles

Less is More

Never overwhelm users.

Only show advanced settings when required.

---

Consistency

Buttons

Cards

Forms

Icons

Spacing

Colours

Typography

should remain consistent throughout the application.

---

Progressive Disclosure

Show basic settings first.

Advanced options should be hidden behind an expandable section.

Example:

▼ Advanced Settings

- Headers
- Timeout
- Organization ID
- Custom Parameters

---

Touch Friendly

Minimum touch target

48px

Comfortable spacing

Large buttons

Swipe gestures where appropriate

---

Feedback

Every action should provide visual feedback.

Examples

Saving...

Saved ✓

Testing...

Success ✓

Error

Fetching Models...

Models Loaded

---

# Color Palette

Primary

#4F46E5

Secondary

#6366F1

Success

#22C55E

Warning

#F59E0B

Danger

#EF4444

Info

#3B82F6

Background (Light)

#F8FAFC

Surface

#FFFFFF

Background (Dark)

#0F172A

Dark Surface

#1E293B

Border

#CBD5E1

Muted Text

#64748B

---

# Theme Support

Light

Dark

System Default

Theme changes should happen instantly.

---

# Typography

Font

Inter

Fallback

System UI

Heading 1

32

Heading 2

26

Heading 3

22

Body

16

Small

14

Caption

12

Line spacing

1.5

---

# Icons

Use Lucide Icons.

Examples

Home

Server

MessageSquare

Settings

Search

Plus

Trash

Copy

Download

Upload

RefreshCw

Check

CircleAlert

Star

Edit

Duplicate

Wifi

Clock

Database

Robot

Key

Eye

EyeOff

---

# Layout

Maximum Content Width

1200px

Mobile

100%

Tablet

Centered

Desktop

Centered

Safe-area support

Required

---

# Navigation

Bottom Navigation

---------------------------------

🏠 Home

🖥 Providers

💬 Chat

⚙ Settings

---------------------------------

Always visible.

---

# Home Screen

Header

Universal AI Endpoint Manager

Cards

Total Providers

Total Models

Last Connected

Failed Tests

Quick Actions

Add Provider

Open Chat

Import

Export

Recent Providers

Recent Chats (future)

---

# Providers Screen

Search Bar

Filter Button

Sort Button

Provider Cards

Floating Action Button

＋ Add Provider

---

# Provider Card

+--------------------------------------+

OpenAI

GPT-4.1

https://api.openai.com

✓ Online

Last Tested 2 min ago

[Chat]

[Test]

[Edit]

⋮

+--------------------------------------+

Long press:

Multi-select (future)

---

# Add/Edit Provider

Form Layout

Provider Name

Provider Type

Base URL

API Key

Selected Model

Notes

▼ Advanced Settings

Organization ID

Headers

Timeout

Buttons

Fetch Models

Test Connection

Save

Cancel

---

# Fetch Models Dialog

Loading Animation

↓

Model List

↓

Search

↓

Select

↓

Save

Manual Entry

↓

Save

---

# Chat Screen

Header

Provider Selector

Model Selector

Conversation

Message Bubbles

Prompt Box

Send Button

Features

Markdown

Code Blocks

Copy

Regenerate (future)

Streaming

Clear Chat

Auto Scroll

---

# Settings Screen

Cards

General

Chat

Providers

Storage

Security

Developer

About

Each card opens its own settings page.

---

# Dialogs

Use bottom sheets on mobile.

Desktop

Centered modal.

---

# Notifications

Use toast notifications.

Examples

Provider Saved

Provider Deleted

Connection Successful

Import Complete

Export Complete

Models Loaded

---

# Loading States

Skeleton cards

Progress indicators

Animated buttons

Never freeze the UI.

---

# Empty States

Providers

"No providers added."

Show Add Provider button.

Chat

"No provider selected."

Settings

Friendly illustration.

---

# Error States

Friendly language.

Examples

Unable to connect.

Check your endpoint.

Retry

Never expose raw stack traces.

---

# Animations

Keep subtle.

Use:

Fade

Slide

Scale

Duration

150–250ms

Avoid excessive animation.

---

# Responsive Behaviour

Phone

Single column

Tablet

Two columns

Desktop

Three-column layout where appropriate

---

# Accessibility

Large touch targets

Keyboard support

Visible focus indicators

Screen reader labels

Colour contrast WCAG AA minimum

---

# Future UI Enhancements

Conversation history

Provider folders

Split-screen chat (tablet)

Benchmark dashboard

Charts

Model comparison view

Request inspector

Prompt library

Plugin manager

Workspace switcher

Cloud sync status

---

# Design Inspiration

The application should combine the simplicity of Apple Settings, the clean organization of GitHub Mobile, the polished feel of Linear, the card-based clarity of Notion, and the speed of ChatGPT Mobile—without closely imitating any one product.

The overall experience should feel modern, lightweight, and purpose-built for managing AI providers.