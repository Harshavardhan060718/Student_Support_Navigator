import {
  Building2,
  Calendar,
  Clock,
  Send,
  Tag,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useRequests } from '../context/useRequests.js'
import { PriorityBadge, StatusBadge } from './StatusBadge.jsx'

export default function RequestPreviewModal({ request, onClose }) {
  const { requests, addFollowUpNote, getTimeline } = useRequests()
  const [note, setNote] = useState('')
  const [noteError, setNoteError] = useState('')

  const liveRequest = request
    ? requests.find((item) => item.id === request.id) || request
    : null

  useEffect(() => {
    setNote('')
    setNoteError('')
  }, [request?.id])

  useEffect(() => {
    if (!request) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [request, onClose])

  if (!liveRequest) return null

  const timeline = getTimeline(liveRequest)
  const canFollowUp = liveRequest.status !== 'Resolved'

  const handleAddNote = (event) => {
    event.preventDefault()
    const trimmed = note.trim()
    if (trimmed.length < 4) {
      setNoteError('Please enter at least 4 characters for a follow-up note.')
      return
    }
    addFollowUpNote(liveRequest.id, trimmed)
    setNote('')
    setNoteError('')
  }

  return (
    <div
      className="backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-panel-elevated modal-enter relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
        />

        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase tabular-nums">
              {liveRequest.id}
            </span>
            <h3
              id="request-modal-title"
              className="mt-1 text-lg font-semibold leading-snug text-white"
            >
              {liveRequest.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close request details"
            className="rounded-xl p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <StatusBadge status={liveRequest.status} />
          <PriorityBadge priority={liveRequest.priority} />
        </div>

        <div className="glass-subtle mt-5 grid grid-cols-1 gap-3 rounded-2xl p-4 text-sm sm:grid-cols-2">
          <div className="flex items-center gap-2 text-slate-200">
            <Tag className="h-4 w-4 shrink-0 text-cyan-300" />
            <span>{liveRequest.category}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-200">
            <Building2 className="h-4 w-4 shrink-0 text-indigo-300" />
            <span>{liveRequest.department}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300 tabular-nums">
            <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
            <span>Submitted: {liveRequest.createdAt}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300 tabular-nums">
            <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
            <span>Updated: {liveRequest.updatedAt}</span>
          </div>
        </div>

        <div className="mt-5">
          <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Request Summary
          </h4>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-200">
            {liveRequest.summary}
          </p>
        </div>

        {/* Activity Timeline */}
        <div className="mt-6">
          <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Activity Timeline
          </h4>
          <ol className="mt-3 space-y-3 border-l border-slate-400/20 pl-4">
            {timeline.map((event) => (
              <li key={event.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[21px] h-2.5 w-2.5 rounded-full bg-cyan-400 ring-4 ring-slate-900"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-white">
                    {event.label}
                  </p>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400 tabular-nums">
                    <Clock className="h-3 w-3" />
                    {event.date}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-300">{event.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Optional Follow-Up Note for Active Requests */}
        {canFollowUp && (
          <form
            onSubmit={handleAddNote}
            className="mt-6 border-t border-slate-400/15 pt-4"
          >
            <label
              htmlFor="followup-note"
              className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
            >
              Add Follow-Up Note
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="followup-note"
                type="text"
                maxLength={280}
                value={note}
                onChange={(e) => {
                  setNote(e.target.value)
                  if (noteError) setNoteError('')
                }}
                placeholder="Share an update or extra context..."
                className="glass-input flex-1 rounded-xl px-3.5 py-2 text-xs"
              />
              <button
                type="submit"
                className="glass-btn-primary inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Post</span>
              </button>
            </div>
            {noteError && (
              <p className="mt-1.5 text-xs font-medium text-rose-300">
                {noteError}
              </p>
            )}
          </form>
        )}

        <div className="mt-6 flex justify-end border-t border-slate-400/15 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="glass-btn-secondary rounded-xl px-4 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
