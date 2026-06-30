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
        <PromptCard key={p.id} id={p.id} title={p.title} description={p.description} prompt={p.prompt} category={p.category} />
      ))}
    </div>
  )
}
