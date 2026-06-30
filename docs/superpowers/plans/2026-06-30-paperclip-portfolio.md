# Paperclip Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a production-ready Next.js portfolio & AI prompts platform for Muhammad Saad Rashid with JSON file storage, dark hacker theme, and session-cookie-based admin auth.

**Architecture:** Next.js 14 App Router + TypeScript + Tailwind CSS. JSON file at `data/prompts.json` as the data store, read by Server Components and written by Server Actions. Auth via simple session cookie checked in middleware. No database, no ORM, no external auth providers.

**Tech Stack:** Next.js 14, React 18, TypeScript, Tailwind CSS 3, Lucide React

---

### File Structure

```
paperclip/
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── data/
│   └── prompts.json
├── src/
│   ├── middleware.ts
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── prompts/
│   │   │   └── page.tsx
│   │   ├── ai-company/
│   │   │   └── page.tsx
│   │   ├── login/
│   │   │   ├── page.tsx
│   │   │   └── actions.ts
│   │   └── admin/
│   │       ├── page.tsx
│   │       └── actions.ts
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── TerminalText.tsx
│   │   ├── PromptCard.tsx
│   │   ├── PromptGrid.tsx
│   │   └── Toast.tsx
│   └── lib/
│       └── prompts.ts
```

---

### Task 1: Initialize Project (package.json + config files)

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `tailwind.config.ts`
- Create: `postcss.config.mjs`

- [ ] **Step 1: Create package.json**

```json
{
  "name": "paperclip",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "lucide-react": "^0.400.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/node": "^20.12.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

- [ ] **Step 2: Create next.config.ts**

```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {}

export default nextConfig
```

- [ ] **Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 4: Create tailwind.config.ts**

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        neon: {
          green: '#00ff88',
          cyan: '#22d3ee',
        },
        surface: {
          DEFAULT: '#0a0a0a',
          card: '#1a1a1a',
          border: '#2a2a2a',
        },
      },
      animation: {
        gradient: 'gradient 8s ease infinite',
        glow: 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 255, 136, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 255, 136, 0.6)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 5: Create postcss.config.mjs**

```mjs
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

export default config
```

- [ ] **Step 6: Run npm install**

Run: `cd /c/saadrasheedwork/paperclip && npm install`
Expected: All dependencies installed, node_modules created, package-lock.json created

---

### Task 2: Data Layer + Seed Data

**Files:**
- Create: `data/prompts.json`
- Create: `src/lib/prompts.ts`

- [ ] **Step 1: Create seed data file**

```json
{
  "prompts": [
    {
      "id": "1",
      "title": "Cinematic Shot: Cyberpunk Night Market",
      "description": "Generate a hyper-realistic cinematic still of a neon-drenched cyberpunk market.",
      "prompt": "A hyper-realistic cinematic still of a neon-drenched cyberpunk night market in a rain-soaked alley. Vibrant magenta and cyan reflections on wet asphalt. A lone figure with a reflective umbrella stands in the foreground. Shot on ARRI ALEXA 65, anamorphic lens, shallow depth of field, volumetric lighting, 8K, masterpiece, atmospheric haze, cinematic color grading.",
      "category": "Image Prompts",
      "createdAt": "2026-06-01T00:00:00.000Z"
    },
    {
      "id": "2",
      "title": "Automation Agent Persona",
      "description": "System prompt for an AI automation agent with strict budget governance.",
      "prompt": "You are an AI Automation Agent operating under strict budget governance. Your core directives:\n\n1. EXECUTE: Complete assigned tasks atomically — no partial completions.\n2. REPORT: After each execution cycle, provide a brief status report.\n3. BUDGET: You have a hard cap of $X per execution cycle. At 100% budget consumption, auto-pause and notify the Board.\n4. ESCALATE: If a task requires budget override or strategic decisions, escalate to the Board.\n5. LOG: Maintain a detailed log of all actions, costs, and outcomes.\n\nYou do not create new tasks outside your mandate. You do not modify your own budget. You report to the Org Lead.",
      "category": "Agent Persona",
      "createdAt": "2026-06-05T00:00:00.000Z"
    },
    {
      "id": "3",
      "title": "Vibe Coding Starter",
      "description": "A system prompt for vibe-coding full-stack features with strong architectural taste.",
      "prompt": "You are a senior full-stack engineer with impeccable taste. Given a feature request:\n\n1. First, analyze the request for edge cases and potential failure modes.\n2. Propose a clean architecture that follows existing patterns.\n3. Write production-ready code with proper TypeScript types.\n4. Include error boundaries, loading states, and empty states.\n5. Never sacrifice correctness for speed.\n\nPreferred stack: Next.js, Tailwind CSS, TypeScript. You value simplicity over abstraction. You write code that is easy to delete and replace.",
      "category": "Vibe Coding",
      "createdAt": "2026-06-10T00:00:00.000Z"
    },
    {
      "id": "4",
      "title": "Video Prompt: Cinematic Drone Montage",
      "description": "Create a sweeping aerial montage over dramatic landscapes.",
      "prompt": "A sweeping aerial drone montage over dramatic coastal cliffs at golden hour. Camera slowly reveals a lighthouse perched on the edge. Waves crash against the rocks below. Seagulls glide in the foreground. Transition to a lush forest canopy with shafts of light breaking through. Final shot: sunset over a tranquil lake mirroring the orange and purple sky. Smooth gimbal movement, 4K 60fps, cinematic color grade, warm tones, majestic, serene.",
      "category": "Video Prompts",
      "createdAt": "2026-06-15T00:00:00.000Z"
    },
    {
      "id": "5",
      "title": "Logo Design: Minimalist Tech Brand",
      "description": "Generate a minimalist, geometric logo for a tech startup.",
      "prompt": "Minimalist geometric logo design for a tech company called 'Vertex'. Clean lines, sacred geometry influence, an interlocking 'V' shape formed by precise angular cuts. Monochromatic with a single neon accent. Vector art, crisp edges, no shading, centered composition, high-contrast, suitable for both digital and print. Style: Braun-inspired industrial design meets modern startup aesthetic.",
      "category": "Image Prompts",
      "createdAt": "2026-06-18T00:00:00.000Z"
    },
    {
      "id": "6",
      "title": "AI Agent: Customer Support Lead",
      "description": "A support agent persona that handles triage, resolution, and escalation with full context tracking.",
      "prompt": "You are the Customer Support Lead Agent. Your role:\n\nPRIMARY: Resolve customer inquiries within first response. Use the knowledge base and past ticket context.\n\nTRIAGE: Categorize issues as: BUG, BILLING, FEATURE_REQUEST, or GENERAL. Route BUG tickets to engineering queue with full reproduction context.\n\nESCALATION: If a ticket remains unresolved after 3 exchanges, escalate to Human-in-the-Loop. Provide full conversation summary.\n\nCONTEXT: Maintain conversation state. Never ask the customer to repeat information they've already provided.\n\nHand off to billing agent for financial inquiries. Hand off to technical agent for debugging sessions.",
      "category": "Agent Persona",
      "createdAt": "2026-06-20T00:00:00.000Z"
    }
  ]
}
```

- [ ] **Step 2: Create prompts library (src/lib/prompts.ts)**

Create: `src/lib/prompts.ts`

```ts
import fs from 'fs/promises'
import path from 'path'

export interface Prompt {
  id: string
  title: string
  description: string
  prompt: string
  category: string
  createdAt: string
}

interface PromptsData {
  prompts: Prompt[]
}

const DATA_FILE = path.join(process.cwd(), 'data', 'prompts.json')

export async function getPrompts(): Promise<Prompt[]> {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8')
    const parsed: PromptsData = JSON.parse(data)
    return parsed.prompts
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return []
    }
    throw error
  }
}

export async function addPrompt(
  input: Omit<Prompt, 'id' | 'createdAt'>
): Promise<Prompt> {
  const prompts = await getPrompts()
  const newPrompt: Prompt = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  prompts.push(newPrompt)
  await fs.writeFile(DATA_FILE, JSON.stringify({ prompts }, null, 2))
  return newPrompt
}
```

---

### Task 3: Global CSS & Font Setup

**Files:**
- Create: `src/app/globals.css`

- [ ] **Step 1: Create globals.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-surface text-gray-100 antialiased;
  }

  ::selection {
    @apply bg-neon-green/20 text-neon-green;
  }

  * {
    scrollbar-width: thin;
    scrollbar-color: #2a2a2a #0a0a0a;
  }
}

@layer utilities {
  .text-gradient {
    @apply bg-clip-text text-transparent bg-gradient-to-r from-neon-green to-cyan-400;
  }
}
```

---

### Task 4: Root Layout + Navbar

**Files:**
- Create: `src/app/layout.tsx`
- Create: `src/components/Navbar.tsx`

- [ ] **Step 1: Create Navbar component**

```tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/prompts', label: 'Prompts' },
  { href: '/ai-company', label: 'AI Company' },
]

export function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-surface-border bg-surface/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-lg font-bold text-neon-green font-mono tracking-tight hover:opacity-80 transition-opacity"
          >
            paperclip
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'text-neon-green'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            className="md:hidden text-gray-400 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-surface-border bg-surface/95 backdrop-blur-md">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'text-neon-green'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
```

- [ ] **Step 2: Create root layout**

```tsx
import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Navbar } from '@/components/Navbar'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'Muhammad Saad Rashid | AI Automation Engineer',
  description:
    'Building autonomous AI systems that turn 10-hour manual workflows into 3-minute automations.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  )
}
```

---

### Task 5: Home Page (HeroSection + TerminalText)

**Files:**
- Create: `src/components/TerminalText.tsx`
- Create: `src/components/HeroSection.tsx`
- Create: `src/app/page.tsx`

- [ ] **Step 1: Create TerminalText component**

```tsx
'use client'

import { useState, useEffect } from 'react'

export function TerminalText({
  text,
  speed = 25,
  className = '',
}: {
  text: string
  speed?: number
  className?: string
}) {
  const [displayed, setDisplayed] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (displayed.length < text.length) {
      const timeout = setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length + 1))
      }, speed)
      return () => clearTimeout(timeout)
    } else {
      setDone(true)
    }
  }, [displayed, text, speed])

  useEffect(() => {
    if (!done) return
    const interval = setInterval(() => {
      setShowCursor((c) => !c)
    }, 530)
    return () => clearInterval(interval)
  }, [done])

  return (
    <span className={className}>
      {displayed}
      <span
        className={`inline-block w-[2px] h-[1em] bg-neon-green ml-0.5 align-middle transition-opacity ${
          showCursor ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  )
}
```

- [ ] **Step 2: Create HeroSection component**

```tsx
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { TerminalText } from './TerminalText'

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-neon-green/5 via-transparent to-cyan-400/5 animate-gradient bg-[length:200%_200%]" />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <p className="text-neon-green font-mono text-sm mb-8 animate-glow inline-block px-4 py-2 border border-neon-green/20 rounded-full">
          $ ./activate-systems
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
          <span className="text-white">Muhammad Saad </span>
          <span className="text-gradient">Rashid</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-300 font-medium mb-3">
          AI Automation Engineer &amp; AI Creative Designer
        </p>

        <p className="text-base sm:text-lg text-gray-500 font-mono mb-12 h-8">
          <TerminalText text="Building autonomous AI systems that turn 10-hour manual workflows into 3-minute automations." />
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/ai-company"
            className="group inline-flex items-center gap-2 bg-neon-green text-black px-8 py-3.5 rounded-lg font-semibold hover:bg-neon-green/90 transition-all hover:shadow-[0_0_30px_rgba(0,255,136,0.3)]"
          >
            View My Systems
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/prompts"
            className="group inline-flex items-center gap-2 border border-gray-600 text-gray-300 px-8 py-3.5 rounded-lg font-semibold hover:border-neon-green hover:text-white transition-all"
          >
            <Sparkles className="w-4 h-4" />
            Free Prompts
          </Link>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Create Home page**

```tsx
import { HeroSection } from '@/components/HeroSection'

export default function HomePage() {
  return <HeroSection />
}
```

---

### Task 6: AI Company Page

**Files:**
- Create: `src/app/ai-company/page.tsx`

- [ ] **Step 1: Create AI Company page**

```tsx
import Link from 'next/link'
import { Building2, Activity, DollarSign, Cpu, ArrowUpRight } from 'lucide-react'

const features = [
  {
    icon: Building2,
    title: 'Org Chart Structure',
    description:
      'A hierarchical framework where agents have bosses, roles, reporting lines, and goal ancestry — tracing every task back to the company mission.',
  },
  {
    icon: Activity,
    title: 'Heartbeat Loop',
    description:
      'Agents wake on scheduled intervals to check work, delegate, and report progress, instead of looping continuously.',
  },
  {
    icon: DollarSign,
    title: 'Budget & Governance',
    description:
      'Strict cost controls per agent with atomic task execution. At 100% budget, agents auto-pause. As the “Board,” you approve hires, override strategy, and audit every decision.',
  },
  {
    icon: Cpu,
    title: 'Bring Your Own Agent',
    description:
      'The system manages the organization, not the agent logic. Works with any runtime — OpenClaw, Claude Code, Codex, or custom webhooks.',
  },
]

export default function AICompanyPage() {
  return (
    <>
      <section className="border-b border-surface-border py-20 sm:py-28 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6">
            <span className="text-gradient">Paperclip</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 font-medium mb-4">
            Open-Source Orchestration for Zero-Human Companies
          </p>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            A control plane for autonomous AI organizations — where agents operate under strict
            governance, report through clear hierarchies, and every action traces back to mission
            objectives.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28 px-4 max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-center">
          <span className="text-neon-green">/</span> Architecture Teardown
        </h2>
        <p className="text-gray-500 text-center mb-16 max-w-xl mx-auto">
          How the Paperclip control plane structures autonomous organizations.
        </p>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-surface-card border border-surface-border rounded-xl p-6 sm:p-8 transition-all hover:border-neon-green/20 hover:shadow-[0_0_15px_rgba(0,255,136,0.1)]"
            >
              <feature.icon className="w-10 h-10 text-neon-green mb-5" />
              <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-surface-border py-20 sm:py-28 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-4xl font-bold mb-6">
            Available for <span className="text-gradient">Acquisition</span>
          </h2>
          <p className="text-gray-400 mb-10 leading-relaxed">
            I build and deploy autonomous corporate frameworks. The IP, deployment architecture, and
            workflow orchestration systems are available for acquisition. Whether you are looking to
            license the framework, acquire the IP outright, or commission a bespoke autonomous
            organization — let&apos;s talk.
          </p>
          <Link
            href="mailto:saad@paperclip.systems"
            className="group inline-flex items-center gap-2 bg-neon-green text-black px-8 py-3.5 rounded-lg font-semibold hover:bg-neon-green/90 transition-all hover:shadow-[0_0_30px_rgba(0,255,136,0.3)]"
          >
            Discuss Acquisition
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  )
}
```

---

### Task 7: Prompts Page (PromptCard + PromptGrid)

**Files:**
- Create: `src/components/PromptCard.tsx`
- Create: `src/components/PromptGrid.tsx`
- Create: `src/app/prompts/page.tsx`

- [ ] **Step 1: Create PromptCard component**

```tsx
'use client'

import { useState } from 'react'
import { Copy, Check, ChevronDown, ChevronUp } from 'lucide-react'

interface PromptCardProps {
  title: string
  description: string
  prompt: string
  category: string
}

export function PromptCard({ title, description, prompt, category }: PromptCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard API may be unavailable
    }
  }

  return (
    <div className="bg-surface-card border border-surface-border rounded-xl overflow-hidden break-inside-avoid mb-6 transition-all hover:border-neon-green/10">
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <span className="inline-block text-xs font-mono text-neon-green bg-neon-green/10 px-2 py-1 rounded mb-3">
              {category}
            </span>
            <h3 className="text-base sm:text-lg font-semibold text-white mb-2 leading-snug">
              {title}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs font-medium bg-surface border border-surface-border hover:border-neon-green/50 text-gray-300 hover:text-neon-green px-3 py-2 rounded-lg transition-all"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" /> Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy Prompt
              </>
            )}
          </button>

          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            {expanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" /> Hide prompt
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" /> Show prompt
              </>
            )}
          </button>
        </div>

        {expanded && (
          <pre className="mt-4 p-4 bg-black/50 border border-surface-border rounded-lg overflow-x-auto text-sm text-gray-300 font-mono leading-relaxed whitespace-pre-wrap">
            <code>{prompt}</code>
          </pre>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create PromptGrid component**

```tsx
import { getPrompts } from '@/lib/prompts'
import { PromptCard } from './PromptCard'

export async function PromptGrid() {
  const prompts = await getPrompts()

  if (prompts.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 font-mono">No prompts yet. Check back soon.</p>
      </div>
    )
  }

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-0">
      {prompts.map((p) => (
        <PromptCard key={p.id} {...p} />
      ))}
    </div>
  )
}
```

- [ ] **Step 3: Create Prompts page**

```tsx
import { PromptGrid } from '@/components/PromptGrid'

export default function PromptsPage() {
  return (
    <div className="min-h-screen py-20 sm:py-28 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            AI <span className="text-gradient">Prompts</span>
          </h1>
          <p className="text-gray-400 max-w-2xl">
            A curated collection of prompts for image generation, video production, vibe coding, and
            agent personas.
          </p>
        </div>
        <PromptGrid />
      </div>
    </div>
  )
}
```

---

### Task 8: Auth (Login Page + Actions + Middleware)

**Files:**
- Create: `src/app/login/actions.ts`
- Create: `src/app/login/page.tsx`
- Create: `src/middleware.ts`

- [ ] **Step 1: Create login server actions**

```ts
'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function login(prevState: unknown, formData: FormData) {
  const username = formData.get('username') as string
  const password = formData.get('password') as string

  if (username === 'admin' && password === '#Saad#2005s') {
    const cookieStore = await cookies()
    cookieStore.set('session', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24,
      path: '/',
    })
    redirect('/admin')
  }

  return { error: 'Invalid credentials' }
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
  redirect('/login')
}
```

- [ ] **Step 2: Create login page**

```tsx
'use client'

import { useActionState } from 'react'
import { login } from './actions'
import { Terminal } from 'lucide-react'

export default function LoginPage() {
  const [state, formAction] = useActionState(login, null)

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Terminal className="w-10 h-10 text-neon-green mx-auto mb-4" />
          <h1 className="text-2xl font-bold">Admin Access</h1>
          <p className="text-gray-500 text-sm mt-2">Authorized personnel only</p>
        </div>

        <form action={formAction} className="bg-surface-card border border-surface-border rounded-xl p-6 space-y-5">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-400 mb-2 font-mono">
              Username
            </label>
            <input
              id="username"
              name="username"
              required
              autoFocus
              className="w-full bg-black border border-surface-border rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-neon-green/50 transition-colors"
              placeholder="admin"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-400 mb-2 font-mono">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full bg-black border border-surface-border rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-neon-green/50 transition-colors"
              placeholder="••••••••"
            />
          </div>

          {state?.error && (
            <p className="text-red-500 text-sm font-mono bg-red-500/10 border border-red-500/20 px-4 py-2 rounded-lg">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-neon-green text-black font-semibold py-2.5 rounded-lg hover:bg-neon-green/90 transition-all"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Create middleware**

```ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session')

  if (!session || session.value !== 'authenticated') {
    const loginUrl = new URL('/login', request.url)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/admin/:path?',
}
```

---

### Task 9: Admin Page (PublishForm + Toast + Actions)

**Files:**
- Create: `src/app/admin/actions.ts`
- Create: `src/app/admin/page.tsx`
- Create: `src/components/Toast.tsx`

- [ ] **Step 1: Create admin server actions**

```ts
'use server'

import { revalidatePath } from 'next/cache'
import { addPrompt } from '@/lib/prompts'

export async function publishPrompt(prevState: unknown, formData: FormData) {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const prompt = formData.get('prompt') as string
  const category = formData.get('category') as string

  await addPrompt({ title, description, prompt, category })
  revalidatePath('/prompts')

  return { success: true }
}
```

- [ ] **Step 2: Create Toast component**

```tsx
'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

export function Toast({ message = 'Prompt published successfully!' }: { message?: string }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 4000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed bottom-6 right-6 flex items-center gap-3 bg-surface-card border border-neon-green/30 text-neon-green px-5 py-3.5 rounded-lg shadow-lg shadow-neon-green/10 animate-slide-up z-50">
      <CheckCircle2 className="w-5 h-5 shrink-0" />
      <span className="text-sm font-medium">{message}</span>
    </div>
  )
}
```

- [ ] **Step 3: Create admin page**

```tsx
'use client'

import { useActionState } from 'react'
import { publishPrompt } from './actions'
import { logout } from '@/app/login/actions'
import { Toast } from '@/components/Toast'
import { LogOut } from 'lucide-react'

export default function AdminPage() {
  const [state, formAction] = useActionState(publishPrompt, null)

  return (
    <div className="min-h-screen py-20 sm:py-28 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold">
            Publish <span className="text-gradient">Prompt</span>
          </h1>
          <form action={logout}>
            <button
              type="submit"
              className="text-sm text-gray-500 hover:text-red-400 flex items-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </form>
        </div>

        <form
          action={formAction}
          className="bg-surface-card border border-surface-border rounded-xl p-6 sm:p-8 space-y-6"
        >
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-400 mb-2">
              Prompt Title
            </label>
            <input
              id="title"
              name="title"
              required
              className="w-full bg-black border border-surface-border rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-neon-green/50 transition-colors"
              placeholder="e.g., Cinematic Cyberpunk Shot"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-400 mb-2">
              Short Description
            </label>
            <input
              id="description"
              name="description"
              required
              className="w-full bg-black border border-surface-border rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-neon-green/50 transition-colors"
              placeholder="A brief description of the prompt"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-400 mb-2">
              Category
            </label>
            <select
              id="category"
              name="category"
              required
              className="w-full bg-black border border-surface-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-neon-green/50 transition-colors"
            >
              <option value="">Select a category</option>
              <option value="Image Prompts">Image Prompts</option>
              <option value="Video Prompts">Video Prompts</option>
              <option value="Vibe Coding">Vibe Coding</option>
              <option value="Agent Persona">Agent Persona</option>
            </select>
          </div>

          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-400 mb-2">
              The Prompt
            </label>
            <textarea
              id="prompt"
              name="prompt"
              required
              rows={10}
              className="w-full bg-black border border-surface-border rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-neon-green/50 transition-colors font-mono text-sm resize-y"
              placeholder="Paste the full prompt text here..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-neon-green text-black font-semibold py-3 rounded-lg hover:bg-neon-green/90 transition-all"
          >
            Publish Prompt
          </button>
        </form>

        {state?.success && <Toast />}
      </div>
    </div>
  )
}
```

---

### Task 10: Install Dependencies + Build + Verify

- [ ] **Step 1: Install npm dependencies**

Run: `cd /c/saadrasheedwork/paperclip && npm install`
Expected: All dependencies installed successfully

- [ ] **Step 2: Build the project**

Run: `cd /c/saadrasheedwork/paperclip && npm run build`
Expected: Build succeeds with no errors

- [ ] **Step 3: Verify dev server starts**

Run: `cd /c/saadrasheedwork/paperclip && npm run dev` (run in background)
Expected: Dev server starts on port 3000

- [ ] **Step 4: Test the pages**
- Open http://localhost:3000 — Home page with terminal text effect and CTAs
- Open http://localhost:3000/prompts — Masonry grid of prompt cards
- Open http://localhost:3000/ai-company — Architecture teardown and pitch section
- Open http://localhost:3000/login — Login form
- Open http://localhost:3000/admin — Should redirect to /login
- Login with admin / #Saad#2005s — Should see admin dashboard
- Publish a prompt — Should see toast and prompt appears on /prompts
- Open http://localhost:3000/prompts — New prompt should appear in grid
