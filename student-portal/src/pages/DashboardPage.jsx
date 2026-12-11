import {
  CheckCircle2,
  Clock,
  Inbox,
  PlusCircle,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import RecentRequestsSection from '../components/RecentRequestsSection.jsx'
import SummaryCard from '../components/SummaryCard.jsx'
import { useAuth } from '../context/useAuth.js'
import { INITIAL_SUPPORT_REQUESTS } from '../data/mockData.js'

export default function DashboardPage() {
  const { user } = useAuth()
  const firstName = user?.name?.split(' ')[0] || 'Student'

  const totalCount = INITIAL_SUPPORT_REQUESTS.length
  const awaitingCount = INITIAL_SUPPORT_REQUESTS.filter(
    (r) => r.status === 'Pending',
  ).length
  const inProgressCount = INITIAL_SUPPORT_REQUESTS.filter(
    (r) => r.status === 'In Progress',
  ).length
  const pendingCount = awaitingCount + inProgressCount
  const resolvedCount = INITIAL_SUPPORT_REQUESTS.filter(
    (r) => r.status === 'Resolved',
  ).length

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-indigo-50 blur-2xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-600/15">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Student Support Navigator</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome back, {firstName}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Your centralized university portal to submit academic, financial,
              housing, and campus IT support requests—and track every update
              from submission to resolution.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              to="/requests/new"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:scale-[0.99]"
            >
              <PlusCircle className="h-4.5 w-4.5" />
              <span>Create Support Request</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Summary Cards */}
      <section aria-label="Request Summary">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          <SummaryCard
            label="Total Requests"
            value={totalCount}
            subtitle="All support tickets submitted this term"
            icon={Inbox}
            tone="indigo"
          />
          <SummaryCard
            label="Pending Requests"
            value={pendingCount}
            subtitle={`${awaitingCount} awaiting review · ${inProgressCount} in progress`}
            icon={Clock}
            tone="amber"
          />
          <SummaryCard
            label="Resolved Requests"
            value={resolvedCount}
            subtitle="Completed by campus support offices"
            icon={CheckCircle2}
            tone="emerald"
          />
        </div>
      </section>

      {/* Recent Requests */}
      <RecentRequestsSection requests={INITIAL_SUPPORT_REQUESTS} />
    </div>
  )
}
