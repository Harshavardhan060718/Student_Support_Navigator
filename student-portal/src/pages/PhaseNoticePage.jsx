import { ArrowLeft, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PhaseNoticePage({ title, description }) {
  return (
    <section className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-60 w-60 rounded-full bg-violet-500/15 blur-3xl"
      />

      <div className="relative max-w-xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-cyan-300 ring-1 ring-cyan-400/25 shadow-[0_0_24px_-4px_rgba(56,189,248,0.35)]">
          <Layers className="h-6 w-6" />
        </div>
        <span className="glass-subtle mt-5 inline-flex rounded-full px-3 py-1 text-xs font-semibold text-cyan-200">
          Phase 1 Foundation · Route Ready
        </span>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {description}
        </p>

        <div className="mt-7">
          <Link
            to="/dashboard"
            className="glass-btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
