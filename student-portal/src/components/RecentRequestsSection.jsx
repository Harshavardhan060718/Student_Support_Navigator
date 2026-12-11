import { ArrowUpRight, Calendar, FolderKanban } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import RequestPreviewModal from './RequestPreviewModal.jsx'
import { PriorityBadge, StatusBadge } from './StatusBadge.jsx'

const FILTER_OPTIONS = ['All', 'Pending', 'In Progress', 'Resolved']

function RequestsSkeleton() {
  return (
    <div className="divide-y divide-slate-400/10 px-6 py-2" aria-hidden="true">
      {[1, 2, 3].map((row) => (
        <div
          key={row}
          className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="space-y-2">
            <div className="skeleton-shimmer h-3 w-32 rounded-full" />
            <div className="skeleton-shimmer h-4 w-72 max-w-full rounded-md" />
          </div>
          <div className="flex items-center gap-3">
            <div className="skeleton-shimmer h-6 w-20 rounded-full" />
            <div className="skeleton-shimmer h-4 w-20 rounded-md" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function RecentRequestsSection({ requests, isLoading = false }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedRequest, setSelectedRequest] = useState(null)

  const filteredRequests =
    activeFilter === 'All'
      ? requests
      : requests.filter((req) => req.status === activeFilter)

  return (
    <section className="glass-panel relative overflow-hidden rounded-2xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"
      />

      <div className="flex flex-col gap-4 border-b border-slate-400/15 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white">
            Recent Support Requests
          </h2>
          <p className="mt-0.5 text-sm text-slate-400">
            Track updates and department routing across your latest submissions.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter recent requests by status"
          className="glass-subtle flex flex-wrap items-center gap-1 rounded-xl p-1"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = activeFilter === option
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(option)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active
                    ? 'bg-gradient-to-r from-indigo-500/35 to-cyan-500/25 text-white ring-1 ring-cyan-400/30 shadow-sm'
                    : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {option}
              </button>
            )
          })}
        </div>
      </div>

      {isLoading ? (
        <RequestsSkeleton />
      ) : filteredRequests.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <div className="glass-subtle flex h-12 w-12 items-center justify-center rounded-full text-slate-400">
            <FolderKanban className="h-6 w-6" />
          </div>
          <p className="mt-3 text-sm font-medium text-white">
            No {activeFilter.toLowerCase()} requests found
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Switch filters or submit a new support request.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-400/12 bg-white/[0.025] text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  <th className="py-3.5 pr-4 pl-6">Request</th>
                  <th className="px-4 py-3.5">Department</th>
                  <th className="px-4 py-3.5">Priority</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Updated</th>
                  <th className="py-3.5 pr-6 pl-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-400/10 text-sm">
                {filteredRequests.map((req) => (
                  <tr
                    key={req.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`Inspect request ${req.id}: ${req.title}`}
                    onClick={() => setSelectedRequest(req)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedRequest(req)
                      }
                    }}
                    className="group cursor-pointer transition-colors duration-150 hover:bg-white/[0.045] focus-visible:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
                  >
                    <td className="py-4 pr-4 pl-6">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-cyan-300 tabular-nums">
                          {req.id}
                        </span>
                        <span className="text-xs text-slate-500">·</span>
                        <span className="text-xs font-medium text-slate-400">
                          {req.category}
                        </span>
                      </div>
                      <p className="mt-1 font-medium text-slate-100 transition-colors group-hover:text-cyan-200">
                        {req.title}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-slate-300">
                      {req.department}
                    </td>
                    <td className="px-4 py-4">
                      <PriorityBadge priority={req.priority} />
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={req.status} />
                    </td>
                    <td className="px-4 py-4 text-slate-400 tabular-nums">
                      {req.updatedAt}
                    </td>
                    <td className="py-4 pr-6 pl-4 text-right">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition-colors group-hover:text-cyan-300">
                        View
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="divide-y divide-slate-400/12 md:hidden">
            {filteredRequests.map((req) => (
              <button
                key={req.id}
                type="button"
                onClick={() => setSelectedRequest(req)}
                className="w-full p-4 text-left transition-colors hover:bg-white/[0.045] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-cyan-300 tabular-nums">
                    {req.id}
                  </span>
                  <StatusBadge status={req.status} />
                </div>
                <p className="mt-2 text-sm font-semibold text-white">
                  {req.title}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span>{req.department}</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Calendar className="h-3.5 w-3.5" />
                    {req.updatedAt}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      <div className="flex items-center justify-between border-t border-slate-400/12 bg-white/[0.02] px-6 py-3.5 text-xs text-slate-400">
        <span>
          Showing {filteredRequests.length} of {requests.length} requests
        </span>
        <Link
          to="/requests"
          className="font-semibold text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md px-1"
        >
          View all requests →
        </Link>
      </div>

      <RequestPreviewModal
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
      />
    </section>
  )
}
