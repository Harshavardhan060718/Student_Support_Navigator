import { CheckCircle2, Clock, RefreshCw } from 'lucide-react'

const STATUS_CONFIG = {
  Pending: {
    classes: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    icon: Clock,
  },
  'In Progress': {
    classes: 'bg-sky-50 text-sky-700 ring-sky-600/20',
    icon: RefreshCw,
  },
  Resolved: {
    classes: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    icon: CheckCircle2,
  },
}

const PRIORITY_CONFIG = {
  Normal: 'bg-slate-100 text-slate-600',
  High: 'bg-orange-50 text-orange-700',
  Urgent: 'bg-rose-50 text-rose-700',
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
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${classes}`}
    >
      {priority}
    </span>
  )
}
