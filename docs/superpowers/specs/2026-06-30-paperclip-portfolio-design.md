# Paperclip Portfolio — Design Spec

## Overview
Personal portfolio & AI prompts platform for Muhammad Saad Rashid. Built as a Next.js 14 App Router application with Tailwind CSS, featuring a dark hacker/developer theme. JSON file-based storage for zero-deploy friction.

## Pages

### 1. Home Page (/)
- **Hero Section:** Name, title ("AI Automation Engineer & AI Creative Designer"), subtitle with terminal typewriter effect, two CTAs ("View My Systems" → /ai-company, "Free Prompts" → /prompts)
- **Design:** Dark background, animated gradient accent, monospace terminal text

### 2. AI Company Page (/ai-company)
- **Headline:** "Paperclip: Open-Source Orchestration for Zero-Human Companies"
- **Architecture Teardown:** 4 feature blocks — Org Chart, Heartbeat Loop, Budget & Governance, Bring Your Own Agent
- **Pitch Section:** "Available for Acquisition" with mailto CTA

### 3. Prompts Page (/prompts)
- Masonry/responsive grid of prompt cards
- Each card: title, description, "Copy Prompt" button
- Expandable `<pre>/<code>` block for raw prompt text
- Supports text, image, and video prompt formats

### 4. Login (/login)
- Username + Password form
- Validates against hardcoded credentials

### 5. Admin Dashboard (/admin)
- **Protected** — middleware checks session cookie
- Publish form: title, description, prompt textarea, category dropdown
- Server Action saves to JSON file, revalidates `/prompts`
- Toast notification on successful publish

## Architecture
- **Next.js 14 App Router** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **JSON file** (`data/prompts.json`) as storage
- **Server Actions** for form submissions and data fetching
- **Session cookie** for auth (no NextAuth needed)
- **Middleware** (`src/middleware.ts`) protects `/admin`

## Design Language
- **Background:** `#0a0a0a` (near-black), card surfaces `#1a1a1a`
- **Accents:** `#00ff88` (neon green), `#22d3ee` (cyan)
- **Typography:** Monospace for code, sans-serif for body
- **Effects:** Terminal typewriter, animated gradient, glow on interactive elements

## Storage Schema (data/prompts.json)
```json
{
  "prompts": [
    {
      "id": "uuid",
      "title": "string",
      "description": "string",
      "prompt": "string (raw text)",
      "category": "Image Prompts | Video Prompts | Vibe Coding | Agent Persona",
      "createdAt": "ISO date string"
    }
  ]
}
```

## Auth Flow
1. User submits login form → Server Action validates against hardcoded creds
2. On success, sets `session` cookie via `cookies()` API
3. Middleware checks `session` cookie on `/admin/*` routes
4. On logout, clears session cookie → redirect to `/login`

## Component Tree
```
RootLayout
├── Navbar (sticky, top nav, responsive hamburger)
├── pages:
│   ├── Home → HeroSection (terminal effect, CTAs)
│   ├── AICompany → ArchitectureTeardown + PitchSection
│   ├── Prompts → PromptGrid → PromptCard[] (expandable, copy)
│   ├── Login → LoginForm
│   └── Admin → PublishForm + Toast
```
