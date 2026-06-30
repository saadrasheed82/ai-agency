'use client'

import { useState } from 'react'
import { publishPrompt } from './actions'
import { logout } from '@/app/login/actions'
import { Toast } from '@/components/Toast'
import { LogOut } from 'lucide-react'

export default function AdminPage() {
  const [published, setPublished] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const result = await publishPrompt(formData)
    if (result?.success) {
      setPublished(true)
      ;(e.target as HTMLFormElement).reset()
    }
  }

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
          onSubmit={handleSubmit}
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

        {published && <Toast />}
      </div>
    </div>
  )
}
