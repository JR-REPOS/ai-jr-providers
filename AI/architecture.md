# Architecture

Project: Universal AI Endpoint Manager

Version: 1.0

Status: Living Document

---

# Overview

The application follows a modular, feature-oriented architecture.

Every layer has a single responsibility.

Pages never communicate directly with AI providers.

Pages only communicate with Services.

Services communicate with Provider Adapters.

Provider Adapters communicate with AI APIs.

This separation makes the application scalable and easy to maintain.

---

# High-Level Architecture

                        User

                         │

                  React Components

                         │

                     Page Layer

                         │

                 Application Services

                         │

                Provider Adapter Layer

                         │

              AI Provider HTTP Clients

                         │

                 External AI Providers

---

# Technology

Framework

React

Build Tool

Vite

Language

JavaScript

Storage

Puter Storage

Styling

CSS Modules

Icons

Lucide

Routing

React Router

Markdown

react-markdown

Syntax Highlighting

rehype-highlight

---

# Folder Structure

src/

    app/

    pages/

    layouts/

    components/

        common/

        forms/

        providers/

        chat/

        settings/

    services/

    providers/

    storage/

    hooks/

    context/

    utils/

    constants/

    assets/

    styles/

---

# Pages

Home

Providers

Provider Details

Provider Form

Chat

Settings

About

Future

Diagnostics

Benchmarks

Prompt Library

---

# Components

Common

Button

Card

Input

Modal

Toast

Spinner

Badge

Bottom Navigation

Provider

Provider Card

Provider Status

Provider Form

Provider Menu

Chat

Message Bubble

Chat Input

Code Block

Markdown Renderer

Typing Indicator

Settings

Toggle

Section

List Item

Danger Button

---

# Services

ProviderService

StorageService

ChatService

ImportExportService

SettingsService

ValidationService

NotificationService

ThemeService

---

# Provider Layer

providers/

OpenAIAdapter

AnthropicAdapter

GeminiAdapter

GroqAdapter

OpenRouterAdapter

AzureAdapter

OllamaAdapter

LMStudioAdapter

GenericOpenAIAdapter

ProviderFactory

---

# Provider Factory

Input

Provider Configuration

↓

Returns

Correct Provider Adapter

Example

ProviderFactory.create(provider)

↓

OpenAIAdapter

or

GroqAdapter

or

OllamaAdapter

etc.

---

# Storage Layer

StorageService

↓

Puter Storage

↓

Browser Cache

↓

Memory Cache

The UI only talks to StorageService.

---

# Data Flow

User taps

Fetch Models

↓

ProviderService

↓

ProviderFactory

↓

Correct Adapter

↓

GET /models

↓

Normalize Response

↓

UI

---

# Chat Flow

User sends message

↓

Chat Page

↓

Chat Service

↓

Provider Factory

↓

Provider Adapter

↓

Provider API

↓

Normalized Response

↓

UI

---

# Error Flow

Provider Error

↓

Normalize

↓

Friendly Error

↓

Toast

↓

Retry Option

---

# State Management

Global State

Theme

Settings

Providers

Chats

Current Provider

Current Model

Local State

Forms

Dialogs

Loading

Selections

Search

---

# Reusable Utilities

URL Validator

Provider Detector

Latency Timer

Request Builder

Markdown Helpers

Token Counter

Clipboard

Export Helper

Import Helper

---

# Import / Export

JSON

↓

Validate

↓

Normalize

↓

Save

Future

Encrypted Archive

---

# Caching

Models

Provider Status

Recent Chats

Settings

Cache should expire automatically.

---

# Security

Never expose API Keys.

Never log Authorization headers.

Never store sensitive data in component state longer than necessary.

Future

Encrypted storage.

---

# Error Handling

Every service returns

Success

Data

Error

Never throw provider-specific errors directly to UI.

---

# Testing Strategy

Unit Tests

Utilities

Services

Provider Adapters

Component Tests

Forms

Cards

Chat

Integration Tests

Fetch Models

Provider Testing

Chat

Import

Export

---

# Performance

Lazy-load pages.

Lazy-load provider adapters.

Virtualize large lists.

Minimize re-renders.

Memoize expensive calculations.

---

# Future Plugin Architecture

Future versions should allow providers to be installed as plugins.

Plugin

↓

Registers Adapter

↓

Provider Factory

↓

Application

No core code changes required.

---

# Design Rules

Every feature should be:

Independent

Reusable

Testable

Documented

Replaceable

No feature should depend directly on another feature.

Communication always happens through services.

---

# Definition of Good Architecture

A new provider should be implementable by creating:

One Adapter

One Configuration

One Icon

One Template

Nothing else.

If multiple existing files require modification to support a new provider, the architecture should be reconsidered.

This principle keeps the application scalable as support expands to dozens of AI providers.