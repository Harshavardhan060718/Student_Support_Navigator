import { Building2, Calendar, Tag, X } from 'lucide-react'
import { PriorityBadge, StatusBadge } from './StatusBadge.jsx'

export default function RequestPreviewModal({ request, onClose }) {
  if (!request) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-semibold tracking-wider text-indigo-600 uppercase tabular-nums">
              {request.id}
            </span>
            <h3
              id="request-modal-title"
              className="mt-1 text-lg font-semibold leading-snug text-slate-900"
            >
              {request.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close request details"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <StatusBadge status={request.status} />
          <PriorityBadge priority={request.priority} />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-4 text-sm sm:grid-cols-2">
          <div className="flex items-center gap-2 text-slate-600">
            <Tag className="h-4 w-4 shrink-0 text-slate-400" />
            <span>{request.category}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Building2 className="h-4 w-4 shrink-0 text-slate-400" />
            <span>{request.department}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 tabular-nums">
            <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
            <span>Submitted: {request.createdAt}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 tabular-nums">
            <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
            <span>Updated: {request.updatedAt}</span>
          </div>
        </div>

        <div className="mt-5">
          <h4 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Request Summary
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {request.summary}
          </p>
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
