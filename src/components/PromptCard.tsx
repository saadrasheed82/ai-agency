'use client'

import Link from 'next/link'
import { Copy, Check, ExternalLink } from 'lucide-react'
import { useState } from 'react'

interface PromptCardProps {
  id: string
  title: string
  description: string
  prompt: string
  category: string
}

export function PromptCard({ id, title, description, prompt, category }: PromptCardProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy(e: React.MouseEvent) {
    e.stopPropagation()
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard API may be unavailable
    }
  }

  return (
    <Link
      href={`/prompts/${id}`}
      className="block bg-surface-card border border-surface-border rounded-xl overflow-hidden break-inside-avoid mb-6 transition-all hover:border-neon-green/30 hover:shadow-[0_0_15px_rgba(0,255,136,0.08)] group"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <span className="inline-block text-xs font-mono text-neon-green bg-neon-green/10 px-2 py-1 rounded mb-3">
              {category}
            </span>
            <h3 className="text-base sm:text-lg font-semibold text-white mb-2 leading-snug group-hover:text-neon-green transition-colors">
              {title}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
          </div>
          <ExternalLink className="w-4 h-4 text-gray-600 mt-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="mt-4" onClick={(e) => e.stopPropagation()}>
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
        </div>
      </div>
    </Link>
  )
}
