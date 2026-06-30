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
