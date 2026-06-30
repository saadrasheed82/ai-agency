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

export async function getPromptById(id: string): Promise<Prompt | null> {
  const prompts = await getPrompts()
  return prompts.find((p) => p.id === id) ?? null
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
