import {
  ArrowUpRight,
  Calendar,
  FileText,
  FolderKanban,
  PlusCircle,
  RotateCcw,
  Search,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import RequestPreviewModal from '../components/RequestPreviewModal.jsx'
import { PriorityBadge, StatusBadge } from '../components/StatusBadge.jsx'
import { useRequests } from '../context/useRequests.js'

const STATUS_TABS = ['All', 'Pending', 'In Progress', 'Resolved']
const PRIORITY_RANK = { Urgent: 3, High: 2, Normal: 1 }

export default function MyRequestsPage() {
  const { requests } = useRequests()

  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [sortBy, setSortBy] = useState('newest')
  const [selectedRequest, setSelectedRequest] = useState(null)

  const categories = useMemo(() => {
    const unique = Array.from(new Set(requests.map((r) => r.category)))
    return ['All', ...unique.sort()]
  }, [requests])

  const statusCounts = useMemo(() => {
    return {
      All: requests.length,
      Pending: requests.filter((r) => r.status === 'Pending').length,
      'In Progress': requests.filter((r) => r.status === 'In Progress').length,
      Resolved: requests.filter((r) => r.status === 'Resolved').length,
    }
  }, [requests])

  const filteredRequests = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const matched = requests.filter((req) => {
      if (statusFilter !== 'All' && req.status !== statusFilter) return false
      if (categoryFilter !== 'All' && req.category !== categoryFilter) {
        return false
      }
      if (!query) return true
      return (
        req.id.toLowerCase().includes(query) ||
        req.title.toLowerCase().includes(query) ||
        req.category.toLowerCase().includes(query) ||
        req.department.toLowerCase().includes(query) ||
        req.summary.toLowerCase().includes(query)
      )
    })

    return [...matched].sort((a, b) => {
      if (sortBy === 'oldest') {
        return a.createdAt.localeCompare(b.createdAt)
      }
      if (sortBy === 'priority') {
        return (
          (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0)
        )
      }
      return b.updatedAt.localeCompare(a.updatedAt)
    })
  }, [requests, searchQuery, statusFilter, categoryFilter, sortBy])

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    statusFilter !== 'All' ||
    categoryFilter !== 'All'

  const resetFilters = () => {
    setSearchQuery('')
    setStatusFilter('All')
    setCategoryFilter('All')
    setSortBy('newest')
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
          className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl"
        />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="glass-subtle inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold text-cyan-200">
              <FileText className="h-3.5 w-3.5 text-cyan-300" />
              <span>{requests.length} Total Tickets</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              My Support Requests
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Search, filter, and inspect timelines or post follow-up updates on
              your submitted campus requests.
            </p>
          </div>

          <Link
            to="/requests/new"
            className="glass-btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <PlusCircle className="h-4.5 w-4.5" />
            <span>Create Support Request</span>
          </Link>
        </div>
      </section>

      {/* Filters & Directory Panel */}
      <section className="glass-panel relative overflow-hidden rounded-3xl">
        <div className="space-y-4 border-b border-slate-400/15 p-5 sm:p-6">
          {/* Status Tabs */}
          <div
            role="tablist"
            aria-label="Filter requests by status"
            className="glass-subtle inline-flex flex-wrap items-center gap-1 rounded-xl p-1"
          >
            {STATUS_TABS.map((tab) => {
              const active = statusFilter === tab
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(tab)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    active
                      ? 'bg-gradient-to-r from-indigo-500/35 to-cyan-500/25 text-white ring-1 ring-cyan-400/30 shadow-sm'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span>{tab}</span>
                  <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-200 tabular-nums">
                    {statusCounts[tab]}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Search + Category + Sort Controls */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-6">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ticket ID, title, or department..."
                aria-label="Search requests"
                className="glass-input w-full rounded-xl py-2.5 pr-9 pl-10 text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="md:col-span-3">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
                className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-slate-900">
                    {cat === 'All' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort requests"
                className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
              >
                <option value="newest" className="bg-slate-900">
                  Sort: Recently Updated
                </option>
                <option value="oldest" className="bg-slate-900">
                  Sort: Oldest First
                </option>
                <option value="priority" className="bg-slate-900">
                  Sort: Highest Priority
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredRequests.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="glass-subtle flex h-12 w-12 items-center justify-center rounded-full text-slate-400">
              <FolderKanban className="h-6 w-6" />
            </div>
            <p className="mt-3 text-sm font-semibold text-white">
              No matching support requests
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Try adjusting your search keywords or clearing active filters.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="glass-btn-secondary mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-400/12 bg-white/[0.025] text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    <th className="py-3.5 pr-4 pl-6">Request</th>
                    <th className="px-4 py-3.5">Department</th>
                    <th className="px-4 py-3.5">Priority</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Submitted</th>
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
                        {req.createdAt}
                      </td>
                      <td className="px-4 py-4 text-slate-400 tabular-nums">
                        {req.updatedAt}
                      </td>
                      <td className="py-4 pr-6 pl-4 text-right">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition-colors group-hover:text-cyan-300">
                          Open
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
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
                    <div className="flex items-center gap-1.5">
                      <PriorityBadge priority={req.priority} />
                      <StatusBadge status={req.status} />
                    </div>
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

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-400/12 bg-white/[0.02] px-6 py-3.5 text-xs text-slate-400">
          <span>
            Showing {filteredRequests.length} of {requests.length} requests
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
            >
              Clear filters
            </button>
          )}
        </div>
      </section>

      <RequestPreviewModal
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
      />
    </div>
  )
}
