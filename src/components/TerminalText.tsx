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
