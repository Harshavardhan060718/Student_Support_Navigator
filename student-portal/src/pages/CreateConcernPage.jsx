import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eraser,
  Info,
  Loader2,
  Lock,
  MessageSquarePlus,
  ShieldAlert,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CONCERN_MAX_LENGTH,
  CONCERN_MIN_LENGTH,
  clearDraftConcern,
  getDraftConcern,
  saveDraftConcern,
  validateConcern,
} from '../services/concernService.js'

const REALISTIC_PLACEHOLDER =
  "Example: I'm having trouble enrolling in CS-342 Distributed Systems because my transfer prerequisite isn't reflecting in the registration portal, and the add/drop deadline is this Friday..."

export default function CreateConcernPage() {
  const navigate = useNavigate()
  const timerRef = useRef(null)

  const [concern, setConcern] = useState(() => getDraftConcern()?.description || '')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const trimmedLength = concern.trim().length
  const totalLength = concern.length
  const meetsMinimum = trimmedLength >= CONCERN_MIN_LENGTH
  const isNearLimit = totalLength >= CONCERN_MAX_LENGTH - 80

  const handleChange = (event) => {
    const nextValue = event.target.value
    setConcern(nextValue)

    if (error) {
      const nextError = validateConcern(nextValue)
      if (!nextError) {
        setError('')
      }
    }
  }

  const handleClear = () => {
    if (isSubmitting) return
    setConcern('')
    setError('')
    clearDraftConcern()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const validationError = validateConcern(concern)
    if (validationError) {
      setError(validationError)
      return
    }

    setError('')
    setIsSubmitting(true)

    const saved = saveDraftConcern(concern)

    timerRef.current = setTimeout(() => {
      setIsSubmitting(false)
      navigate('/requests/recommendations', {
        state: { concern: saved.description },
      })
    }, 1000)
  }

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
          className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-violet-500/18 blur-3xl"
        />

        <div className="relative max-w-2xl">
          <div className="glass-subtle inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold text-cyan-200">
            <MessageSquarePlus className="h-3.5 w-3.5 text-cyan-300" />
            <span>Step 1 of 2 · Describe Your Concern</span>
          </div>
          <h2 className="mt-3.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            How can we support you today?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
            Tell us what you&apos;re experiencing. Our support system will help
            identify the most relevant university resources.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Concern Form Panel */}
        <section className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/45 to-transparent"
          />

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="concern-description"
                  className="text-sm font-semibold text-slate-100"
                >
                  Describe your concern
                </label>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                    meetsMinimum ? 'text-emerald-300' : 'text-slate-400'
                  }`}
                >
                  {meetsMinimum ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Minimum length met
                    </>
                  ) : (
                    `Minimum ${CONCERN_MIN_LENGTH} characters`
                  )}
                </span>
              </div>

              <textarea
                id="concern-description"
                rows={7}
                maxLength={CONCERN_MAX_LENGTH}
                disabled={isSubmitting}
                value={concern}
                onChange={handleChange}
                placeholder={REALISTIC_PLACEHOLDER}
                aria-invalid={Boolean(error)}
                aria-describedby="concern-counter concern-help-error"
                className={`glass-input mt-2.5 w-full resize-y rounded-2xl p-4 text-sm leading-relaxed disabled:cursor-not-allowed disabled:opacity-60 ${
                  error
                    ? 'border-rose-400/60 focus:border-rose-400 focus:shadow-[0_0_0_3px_rgba(244,63,94,0.2)]'
                    : ''
                }`}
              />

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <div id="concern-help-error" className="min-h-5">
                  {error ? (
                    <p
                      role="alert"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                      <span>{error}</span>
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400">
                      Include relevant course codes, office names, or upcoming
                      deadlines.
                    </p>
                  )}
                </div>

                <span
                  id="concern-counter"
                  className={`font-mono text-xs font-medium tabular-nums ${
                    isNearLimit ? 'text-amber-300' : 'text-slate-400'
                  }`}
                >
                  {totalLength} / {CONCERN_MAX_LENGTH}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-400/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleClear}
                disabled={isSubmitting || (!concern && !error)}
                className="glass-btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Eraser className="h-4 w-4" />
                <span>Clear Form</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="glass-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold disabled:cursor-wait disabled:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                    <span>Preparing Recommendations...</span>
                  </>
                ) : (
                  <>
                    <span>Continue</span>
                    <ArrowRight className="h-4.5 w-4.5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Helpful Guidance Panel */}
        <aside className="glass-panel relative overflow-hidden rounded-3xl p-6 lg:col-span-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/45 to-transparent"
          />

          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-cyan-300 ring-1 ring-cyan-400/25">
              <Info className="h-4.5 w-4.5" />
            </div>
            <h3 className="text-base font-semibold text-white">
              Helpful Guidance
            </h3>
          </div>

          <div className="mt-5 space-y-3.5 text-xs leading-relaxed text-slate-300">
            <div className="glass-subtle rounded-2xl p-3.5">
              <p className="font-semibold text-white">Be specific and clear</p>
              <p className="mt-1 text-slate-400">
                Describe what happened, which academic or campus service is
                involved, and any time-sensitive deadlines.
              </p>
            </div>

            <div className="glass-subtle flex items-start gap-2.5 rounded-2xl p-3.5">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" />
              <div>
                <p className="font-semibold text-white">Protect your privacy</p>
                <p className="mt-1 text-slate-400">
                  Do not share passwords, PINs, bank numbers, or unnecessary
                  sensitive personal details in your description.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-3.5">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <div>
                  <p className="font-semibold text-amber-200">
                    Immediate Safety Notice
                  </p>
                  <p className="mt-1 text-amber-100/80">
                    If you or someone else is in immediate danger, please
                    contact local emergency services or university campus
                    security/counseling personnel directly instead of relying on
                    this portal.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-400">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span>Your draft stays temporary until you continue.</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
