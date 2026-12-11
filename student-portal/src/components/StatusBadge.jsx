import { CheckCircle2, Clock, RefreshCw } from 'lucide-react'

const STATUS_CONFIG = {
  Pending: {
    classes: 'bg-amber-500/15 text-amber-300 ring-amber-400/30',
    icon: Clock,
  },
  'In Progress': {
    classes: 'bg-cyan-500/15 text-cyan-300 ring-cyan-400/30',
    icon: RefreshCw,
  },
  Resolved: {
    classes: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30',
    icon: CheckCircle2,
  },
}

const PRIORITY_CONFIG = {
  Normal: 'bg-slate-400/12 text-slate-300 ring-slate-400/20',
  High: 'bg-orange-500/15 text-orange-300 ring-orange-400/25',
  Urgent: 'bg-rose-500/15 text-rose-300 ring-rose-400/30',
}

export function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.Pending
  const Icon = config.icon

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${config.classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      {status}
    </span>
  )
}

export function PriorityBadge({ priority }) {
  const classes = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.Normal

  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${classes}`}
    >
      {priority}
    </span>
  )
}
