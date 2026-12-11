import { ArrowLeft, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PhaseNoticePage({ title, description }) {
  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-xs sm:p-10">
      <div className="max-w-xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
          <Layers className="h-6 w-6" />
        </div>
        <span className="mt-5 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          Phase 1 Foundation · Route Ready
        </span>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {description}
        </p>

        <div className="mt-6">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
