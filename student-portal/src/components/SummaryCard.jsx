const TONE_CLASSES = {
  indigo: {
    iconBg: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
    accent: 'group-hover:border-indigo-200',
  },
  amber: {
    iconBg: 'bg-amber-50 text-amber-600 ring-amber-100',
    accent: 'group-hover:border-amber-200',
  },
  emerald: {
    iconBg: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
    accent: 'group-hover:border-emerald-200',
  },
}

export default function SummaryCard({
  label,
  value,
  subtitle,
  icon: Icon,
  tone = 'indigo',
}) {
  const styles = TONE_CLASSES[tone] || TONE_CLASSES.indigo

  return (
    <div
      className={`group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${styles.accent}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
            {value}
          </p>
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105 ${styles.iconBg}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {subtitle && (
        <p className="mt-3 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
          {subtitle}
        </p>
      )}
    </div>
  )
}
