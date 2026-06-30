import Link from 'next/link'
import { Building2, Activity, DollarSign, Cpu, ArrowUpRight } from 'lucide-react'

const features = [
  {
    icon: Building2,
    title: 'Org Chart Structure',
    description:
      'A hierarchical framework where agents have bosses, roles, reporting lines, and goal ancestry — tracing every task back to the company mission.',
  },
  {
    icon: Activity,
    title: 'Heartbeat Loop',
    description:
      'Agents wake on scheduled intervals to check work, delegate, and report progress, instead of looping continuously.',
  },
  {
    icon: DollarSign,
    title: 'Budget & Governance',
    description:
      'Strict cost controls per agent with atomic task execution. At 100% budget, agents auto-pause. As the “Board,” you approve hires, override strategy, and audit every decision.',
  },
  {
    icon: Cpu,
    title: 'Bring Your Own Agent',
    description:
      'The system manages the organization, not the agent logic. Works with any runtime — OpenClaw, Claude Code, Codex, or custom webhooks.',
  },
]

export default function AICompanyPage() {
  return (
    <>
      <section className="border-b border-surface-border py-20 sm:py-28 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6">
            <span className="text-gradient">Paperclip</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 font-medium mb-4">
            Open-Source Orchestration for Zero-Human Companies
          </p>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            A control plane for autonomous AI organizations — where agents operate under strict
            governance, report through clear hierarchies, and every action traces back to mission
            objectives.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28 px-4 max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-center">
          <span className="text-neon-green">/</span> Architecture Teardown
        </h2>
        <p className="text-gray-500 text-center mb-16 max-w-xl mx-auto">
          How the Paperclip control plane structures autonomous organizations.
        </p>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-surface-card border border-surface-border rounded-xl p-6 sm:p-8 transition-all hover:border-neon-green/20 hover:shadow-[0_0_15px_rgba(0,255,136,0.1)]"
            >
              <feature.icon className="w-10 h-10 text-neon-green mb-5" />
              <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-surface-border py-20 sm:py-28 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-4xl font-bold mb-6">
            Available for <span className="text-gradient">Acquisition</span>
          </h2>
          <p className="text-gray-400 mb-10 leading-relaxed">
            I build and deploy autonomous corporate frameworks. The IP, deployment architecture, and
            workflow orchestration systems are available for acquisition. Whether you are looking to
            license the framework, acquire the IP outright, or commission a bespoke autonomous
            organization — let&apos;s talk.
          </p>
          <Link
            href="mailto:saad@paperclip.systems"
            className="group inline-flex items-center gap-2 bg-neon-green text-black px-8 py-3.5 rounded-lg font-semibold hover:bg-neon-green/90 transition-all hover:shadow-[0_0_30px_rgba(0,255,136,0.3)]"
          >
            Discuss Acquisition
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  )
}
