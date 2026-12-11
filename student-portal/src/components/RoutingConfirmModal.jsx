import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useRequests } from '../context/useRequests.js'
import { clearDraftConcern } from '../services/concernService.js'
import { PriorityBadge, StatusBadge } from './StatusBadge.jsx'

const PRIORITIES = ['Normal', 'High', 'Urgent']

function deriveDefaultTitle(concernText) {
  const cleaned = (concernText || '').replace(/\s+/g, ' ').trim()
  if (!cleaned) return ''
  const firstSentence = cleaned.split(/[.!?\n]/)[0]?.trim() || cleaned
  if (firstSentence.length <= 72) return firstSentence
  const truncated = firstSentence.slice(0, 69)
  const lastSpace = truncated.lastIndexOf(' ')
  return `${lastSpace > 30 ? truncated.slice(0, lastSpace) : truncated}...`
}

export default function RoutingConfirmModal({
  isOpen,
  onClose,
  concern,
  selectedOffice,
  priority = 'Normal',
}) {
  const { createRequest } = useRequests()
  const timerRef = useRef(null)

  const [title, setTitle] = useState('')
  const [chosenPriority, setChosenPriority] = useState(priority)
  const [titleError, setTitleError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [createdTicket, setCreatedTicket] = useState(null)

  useEffect(() => {
    if (!isOpen) return
    setTitle(deriveDefaultTitle(concern))
    setChosenPriority(priority)
    setTitleError('')
    setIsSubmitting(false)
    setCreatedTicket(null)
  }, [isOpen, concern, priority])

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, isSubmitting, onClose])

  if (!isOpen || !selectedOffice) return null

  const handleConfirmSubmit = (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const trimmedTitle = title.trim()
    if (trimmedTitle.length < 5) {
      setTitleError('Please provide a short title (at least 5 characters).')
      return
    }

    setTitleError('')
    setIsSubmitting(true)

    timerRef.current = setTimeout(() => {
      const ticket = createRequest({
        title: trimmedTitle,
        category: selectedOffice.category,
        department: selectedOffice.department,
        priority: chosenPriority,
        summary: concern,
      })
      clearDraftConcern()
      setIsSubmitting(false)
      setCreatedTicket(ticket)
    }, 600)
  }

  return (
    <div
      className="backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="routing-modal-title"
      onClick={() => {
        if (!isSubmitting) onClose()
      }}
    >
      <div
        className="glass-panel-elevated modal-enter relative w-full max-w-lg overflow-hidden rounded-3xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/65 to-transparent"
        />

        {createdTicket ? (
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30 shadow-[0_0_24px_-4px_rgba(16,185,129,0.45)]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wider text-emerald-300 uppercase tabular-nums">
                    {createdTicket.id} Created
                  </span>
                  <h3
                    id="routing-modal-title"
                    className="text-lg font-bold text-white"
                  >
                    Support Request Submitted
                  </h3>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Your concern has been logged and routed to{' '}
              <span className="font-semibold text-white">
                {createdTicket.department}
              </span>
              . You can track progress from your dashboard or requests
              directory.
            </p>

            <div className="glass-subtle mt-5 space-y-3 rounded-2xl p-4 text-sm">
              <div>
                <p className="text-xs font-medium text-slate-400">Title</p>
                <p className="mt-0.5 font-semibold text-white">
                  {createdTicket.title}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-400/12 pt-3">
                <div className="flex items-center gap-2">
                  <StatusBadge status={createdTicket.status} />
                  <PriorityBadge priority={createdTicket.priority} />
                </div>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {createdTicket.createdAt}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-400/15 pt-4 sm:flex-row sm:justify-end">
              <Link
                to="/dashboard"
                className="glass-btn-secondary inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Back to Dashboard
              </Link>
              <Link
                to="/requests"
                className="glass-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FileText className="h-4 w-4" />
                <span>View in My Requests</span>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirmSubmit} noValidate>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                  Final Confirmation
                </span>
                <h3
                  id="routing-modal-title"
                  className="mt-1 text-lg font-semibold text-white"
                >
                  Confirm &amp; Submit Request
                </h3>
              </div>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={onClose}
                aria-label="Close confirmation modal"
                className="rounded-xl p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {/* Request Title */}
              <div>
                <label
                  htmlFor="confirm-request-title"
                  className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                >
                  Request Subject
                </label>
                <input
                  id="confirm-request-title"
                  type="text"
                  maxLength={120}
                  disabled={isSubmitting}
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value)
                    if (titleError && e.target.value.trim().length >= 5) {
                      setTitleError('')
                    }
                  }}
                  placeholder="Short summary of your support request"
                  aria-invalid={Boolean(titleError)}
                  className={`glass-input mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm ${
                    titleError ? 'border-rose-400/60' : ''
                  }`}
                />
                {titleError && (
                  <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-rose-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{titleError}</span>
                  </p>
                )}
              </div>

              {/* Priority Selector */}
              <div>
                <span className="block text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  Urgency Level
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {PRIORITIES.map((level) => {
                    const active = chosenPriority === level
                    return (
                      <button
                        key={level}
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => setChosenPriority(level)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          active
                            ? 'border-cyan-400/45 bg-cyan-500/20 text-white shadow-[0_0_16px_-4px_rgba(34,211,238,0.4)]'
                            : 'border-slate-400/15 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]'
                        }`}
                      >
                        {level}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Routing Summary */}
              <div className="glass-subtle space-y-2.5 rounded-2xl p-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Category</span>
                  <span className="font-semibold text-white">
                    {selectedOffice.category}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Target Office</span>
                  <span className="inline-flex items-center gap-1.5 text-right font-medium text-cyan-200">
                    <Building2 className="h-3.5 w-3.5 shrink-0" />
                    {selectedOffice.department}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Expected Response</span>
                  <span className="inline-flex items-center gap-1.5 text-slate-300">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {selectedOffice.responseTime}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-400/15 pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={onClose}
                className="glass-btn-secondary rounded-xl px-4 py-2.5 text-sm font-medium disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Keep Reviewing
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="glass-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:cursor-wait disabled:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Submitting Request...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Support Request</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
