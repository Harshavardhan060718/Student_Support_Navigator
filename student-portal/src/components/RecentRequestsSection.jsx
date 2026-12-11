import { ArrowUpRight, Calendar, FolderKanban } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import RequestPreviewModal from './RequestPreviewModal.jsx'
import { PriorityBadge, StatusBadge } from './StatusBadge.jsx'

const FILTER_OPTIONS = ['All', 'Pending', 'In Progress', 'Resolved']

export default function RecentRequestsSection({ requests }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedRequest, setSelectedRequest] = useState(null)

  const filteredRequests =
    activeFilter === 'All'
      ? requests
      : requests.filter((req) => req.status === activeFilter)

  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white shadow-xs">
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Support Requests
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Track updates and department routing across your latest submissions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100/80 p-1">
          {FILTER_OPTIONS.map((option) => {
            const active = activeFilter === option
            return (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option}
              </button>
            )
          })}
        </div>
      </div>

      {filteredRequests.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <FolderKanban className="h-6 w-6" />
          </div>
          <p className="mt-3 text-sm font-medium text-slate-900">
            No {activeFilter.toLowerCase()} requests found
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Switch filters or submit a new support request.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/60 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  <th className="py-3.5 pr-4 pl-6">Request</th>
                  <th className="px-4 py-3.5">Department</th>
                  <th className="px-4 py-3.5">Priority</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Updated</th>
                  <th className="py-3.5 pr-6 pl-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredRequests.map((req) => (
                  <tr
                    key={req.id}
                    onClick={() => setSelectedRequest(req)}
                    className="group cursor-pointer transition-colors hover:bg-slate-50/90"
                  >
                    <td className="py-4 pr-4 pl-6">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-indigo-600 tabular-nums">
                          {req.id}
                        </span>
                        <span className="text-xs text-slate-400">·</span>
                        <span className="text-xs font-medium text-slate-500">
                          {req.category}
                        </span>
                      </div>
                      <p className="mt-1 font-medium text-slate-900 transition-colors group-hover:text-indigo-600">
                        {req.title}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-slate-600">{req.department}</td>
                    <td className="px-4 py-4">
                      <PriorityBadge priority={req.priority} />
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={req.status} />
                    </td>
                    <td className="px-4 py-4 text-slate-500 tabular-nums">
                      {req.updatedAt}
                    </td>
                    <td className="py-4 pr-6 pl-4 text-right">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition-colors group-hover:text-indigo-600">
                        View
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="divide-y divide-slate-100 md:hidden">
            {filteredRequests.map((req) => (
              <button
                key={req.id}
                type="button"
                onClick={() => setSelectedRequest(req)}
                className="w-full p-4 text-left transition-colors hover:bg-slate-50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-indigo-600 tabular-nums">
                    {req.id}
                  </span>
                  <StatusBadge status={req.status} />
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-900">
                  {req.title}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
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

      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/40 px-6 py-3.5 text-xs text-slate-500">
        <span>
          Showing {filteredRequests.length} of {requests.length} requests
        </span>
        <Link
          to="/requests"
          className="font-semibold text-indigo-600 transition-colors hover:text-indigo-700"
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
