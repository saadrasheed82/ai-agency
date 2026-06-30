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
