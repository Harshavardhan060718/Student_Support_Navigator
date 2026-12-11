import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Mail,
  MapPin,
  MessageSquareQuote,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import RoutingConfirmModal from '../components/RoutingConfirmModal.jsx'
import { PriorityBadge } from '../components/StatusBadge.jsx'
import { getDraftConcern } from '../services/concernService.js'
import { analyzeConcern } from '../services/recommendationService.js'

export default function RecommendationsPage() {
  const location = useLocation()
  const navigate = useNavigate()

  const submittedConcern =
    location.state?.concern || getDraftConcern()?.description || ''

  const analysis = useMemo(
    () => (submittedConcern ? analyzeConcern(submittedConcern) : null),
    [submittedConcern],
  )

  const [selectedId, setSelectedId] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)

  const allOptions = analysis
    ? [analysis.primary, ...analysis.alternatives]
    : []

  const activeOffice =
    allOptions.find((opt) => opt.id === selectedId) || analysis?.primary || null

  const isPrimarySelected =
    activeOffice && analysis && activeOffice.id === analysis.primary.id

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-60 w-60 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-48 w-64 rounded-full bg-violet-500/15 blur-3xl"
        />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <div className="glass-subtle inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold text-cyan-200">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>Step 2 of 2 · Guided Support Recommendations</span>
            </div>
            <h2 className="mt-3.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Your Support Recommendations
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              Based on your concern, we&apos;ve matched the most relevant
              university office, self-service guides, and recommended next
              steps.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/requests/new')}
            className="glass-btn-secondary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
        </div>
      </section>

      {!submittedConcern || !analysis || !activeOffice ? (
        <section className="glass-panel rounded-3xl p-8 text-center">
          <p className="text-base font-semibold text-white">
            No concern submitted yet
          </p>
          <p className="mt-1.5 text-sm text-slate-400">
            Describe your concern first so we can match the right university
            support offices and resources.
          </p>
          <div className="mt-5">
            <Link
              to="/requests/new"
              className="glass-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go to Concern Form</span>
            </Link>
          </div>
        </section>
      ) : (
        <>
          {/* Optional Safety Alert Banner */}
          {analysis.safetyAlert && (
            <section
              role="alert"
              className="rounded-2xl border border-amber-400/35 bg-amber-500/12 p-5 backdrop-blur-md"
            >
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                <div className="text-sm leading-relaxed text-amber-100">
                  <p className="font-semibold text-amber-200">
                    Immediate Support &amp; Safety Resources Available
                  </p>
                  <p className="mt-1 text-xs text-amber-100/85">
                    Your description mentions urgent safety or distress
                    indicators. If you need immediate help, please contact
                    Campus Security, local emergency services, or the 24/7
                    Student Wellness Crisis Line directly rather than waiting
                    for a portal ticket response.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Submitted Concern Summary Strip */}
          <section className="glass-panel rounded-2xl p-5 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-cyan-300 ring-1 ring-cyan-400/25">
                  <MessageSquareQuote className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      Your Submitted Concern
                    </h3>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      ({submittedConcern.length} chars)
                    </span>
                  </div>
                  <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
                    {submittedConcern}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/requests/new')}
                className="shrink-0 self-start rounded-lg px-2 py-1 text-xs font-semibold text-cyan-300 transition-colors hover:bg-white/[0.06] hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Edit concern
              </button>
            </div>
          </section>

          {/* Main Recommendations Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Active Office Recommendation Card */}
            <section className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
              />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/30">
                      <Compass className="h-3.5 w-3.5" />
                      {isPrimarySelected
                        ? analysis.matchConfidence
                        : 'Selected Alternative'}
                    </span>
                    <PriorityBadge priority={analysis.suggestedPriority} />
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {activeOffice.category}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-200">
                    <Building2 className="h-4 w-4 text-indigo-300" />
                    {activeOffice.department}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {activeOffice.summary}
              </p>

              {/* Detected Keywords */}
              {isPrimarySelected && analysis.matchedKeywords.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-slate-400">
                    Matched topics:
                  </span>
                  {analysis.matchedKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="glass-subtle rounded-lg px-2.5 py-0.5 text-xs font-medium text-cyan-200"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              )}

              {/* Office Info Grid */}
              <div className="glass-subtle mt-6 grid grid-cols-1 gap-3 rounded-2xl p-4 text-xs sm:grid-cols-2">
                <div className="flex items-center gap-2.5 text-slate-200">
                  <Clock className="h-4 w-4 shrink-0 text-cyan-300" />
                  <div>
                    <p className="text-slate-400">Typical Response</p>
                    <p className="font-medium text-white">
                      {activeOffice.responseTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 text-slate-200">
                  <Clock className="h-4 w-4 shrink-0 text-indigo-300" />
                  <div>
                    <p className="text-slate-400">Office Hours</p>
                    <p className="font-medium text-white">
                      {activeOffice.officeHours}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 text-slate-200">
                  <MapPin className="h-4 w-4 shrink-0 text-violet-300" />
                  <div>
                    <p className="text-slate-400">Location</p>
                    <p className="font-medium text-white">
                      {activeOffice.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 text-slate-200">
                  <Mail className="h-4 w-4 shrink-0 text-emerald-300" />
                  <div>
                    <p className="text-slate-400">Department Email</p>
                    <p className="font-medium text-white">
                      {activeOffice.contactEmail}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actionable Next Steps */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Recommended Next Steps
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeOffice.recommendedSteps.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Self-Service Resource Guides */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Helpful University Guides
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeOffice.resources.map((res) => (
                    <div
                      key={res.title}
                      className="glass-subtle glass-card-interactive rounded-2xl p-4"
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{res.type}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-white">
                        {res.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {res.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Action */}
              <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-400/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => navigate('/requests/new')}
                  className="glass-btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Concern Form</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmOpen(true)}
                  className="glass-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  <span>Proceed with {activeOffice.category}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </section>

            {/* Alternative Routing Selector */}
            <aside className="glass-panel relative overflow-hidden rounded-3xl p-6 lg:col-span-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/45 to-transparent"
              />

              <h3 className="text-base font-semibold text-white">
                Routing Options
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Not the right office? Select an alternative university
                department to preview its resources and route your request.
              </p>

              <div className="mt-4 space-y-2.5" role="radiogroup" aria-label="Select support office">
                {allOptions.map((option, index) => {
                  const selected = activeOffice.id === option.id
                  const isTopMatch = index === 0
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setSelectedId(option.id)}
                      className={`w-full rounded-2xl border p-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        selected
                          ? 'border-cyan-400/40 bg-gradient-to-r from-indigo-500/20 to-cyan-500/12 shadow-[0_0_20px_-6px_rgba(56,189,248,0.4)]'
                          : 'border-slate-400/15 bg-white/[0.03] hover:border-slate-400/30 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white">
                          {option.category}
                        </span>
                        {isTopMatch && (
                          <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[10px] font-semibold text-cyan-200 ring-1 ring-cyan-400/30">
                            Best Match
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        {option.department}
                      </p>
                    </button>
                  )
                })}
              </div>
            </aside>
          </div>
        </>
      )}

      <RoutingConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        concern={submittedConcern}
        selectedOffice={activeOffice}
        priority={analysis?.suggestedPriority || 'Normal'}
      />
    </div>
  )
}
