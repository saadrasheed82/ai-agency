import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Copy } from 'lucide-react'
import { getPromptById, getPrompts } from '@/lib/prompts'
import { CopyButton } from './copy-button'

export async function generateStaticParams() {
  const prompts = await getPrompts()
  return prompts.map((p) => ({ id: p.id }))
}

export default async function PromptDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const prompt = await getPromptById(id)

  if (!prompt) {
    notFound()
  }

  return (
    <div className="min-h-screen py-20 sm:py-28 px-4">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/prompts"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-300 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to prompts
        </Link>

        <div className="bg-surface-card border border-surface-border rounded-xl p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
            <div>
              <span className="inline-block text-xs font-mono text-neon-green bg-neon-green/10 px-2 py-1 rounded mb-3">
                {prompt.category}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                {prompt.title}
              </h1>
              <p className="text-gray-400 mt-2">{prompt.description}</p>
            </div>
          </div>

          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium text-gray-400 font-mono">Prompt</h2>
            <CopyButton prompt={prompt.prompt} />
          </div>

          <pre className="p-5 bg-black/50 border border-surface-border rounded-lg overflow-x-auto text-sm text-gray-300 font-mono leading-relaxed whitespace-pre-wrap">
            <code>{prompt.prompt}</code>
          </pre>
        </div>
      </div>
    </div>
  )
}
