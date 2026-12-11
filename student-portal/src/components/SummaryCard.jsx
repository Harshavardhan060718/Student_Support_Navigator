const TONE_CLASSES = {
  indigo: {
    iconBg:
      'bg-indigo-500/15 text-indigo-300 ring-indigo-400/30 shadow-[0_0_20px_-4px_rgba(99,102,241,0.45)]',
    topGlow: 'via-indigo-400/50',
    orb: 'bg-indigo-500/15',
  },
  amber: {
    iconBg:
      'bg-amber-500/15 text-amber-300 ring-amber-400/30 shadow-[0_0_20px_-4px_rgba(245,158,11,0.4)]',
    topGlow: 'via-amber-400/45',
    orb: 'bg-amber-500/12',
  },
  emerald: {
    iconBg:
      'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30 shadow-[0_0_20px_-4px_rgba(16,185,129,0.4)]',
    topGlow: 'via-emerald-400/50',
    orb: 'bg-emerald-500/12',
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
    <div className="glass-panel glass-card-interactive group relative overflow-hidden rounded-2xl p-5">
      {/* Subtle top rim highlight */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent ${styles.topGlow} to-transparent`}
      />
      {/* Corner ambient tint */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-70 ${styles.orb}`}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-300">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white tabular-nums">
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
        <p className="relative mt-4 border-t border-slate-400/12 pt-3 text-xs font-medium text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  )
}
