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
