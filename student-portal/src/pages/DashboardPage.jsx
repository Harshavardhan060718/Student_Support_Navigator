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
import { useRequests } from '../context/useRequests.js'

export default function DashboardPage() {
  const { user } = useAuth()
  const { requests } = useRequests()
  const firstName = user?.name?.split(' ')[0] || 'Student'

  const totalCount = requests.length
  const awaitingCount = requests.filter(
    (r) => r.status === 'Pending',
  ).length
  const inProgressCount = requests.filter(
    (r) => r.status === 'In Progress',
  ).length
  const pendingCount = awaitingCount + inProgressCount
  const resolvedCount = requests.filter(
    (r) => r.status === 'Resolved',
  ).length

  return (
    <div className="space-y-6">
      {/* Glass Welcome Banner */}
      <section className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-64 rounded-full bg-cyan-500/10 blur-3xl"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="glass-subtle inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold text-cyan-200">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>Student Support Navigator</span>
            </div>
            <h2 className="mt-3.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome back,{' '}
              <span className="bg-gradient-to-r from-white via-cyan-100 to-indigo-200 bg-clip-text text-transparent">
                {firstName}
              </span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              Your centralized university portal to submit academic, financial,
              housing, and campus IT support requests—and track every update
              from submission to resolution.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              to="/requests/new"
              className="glass-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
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
      <RecentRequestsSection requests={requests.slice(0, 6)} />
    </div>
  )
}
