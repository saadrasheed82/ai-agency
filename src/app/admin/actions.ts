'use server'

import { revalidatePath } from 'next/cache'
import { addPrompt } from '@/lib/prompts'

export async function publishPrompt(formData: FormData) {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const prompt = formData.get('prompt') as string
  const category = formData.get('category') as string

  await addPrompt({ title, description, prompt, category })
  revalidatePath('/prompts')

  return { success: true }
}
