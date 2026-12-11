const TONES = {
  forest: { bar: "bg-forest", number: "text-forest" },
  terracotta: { bar: "bg-terracotta", number: "text-clay" },
  olive: { bar: "bg-olive", number: "text-olive-dark" },
  sage: { bar: "bg-sage-dark", number: "text-sage-dark" },
};

/**
 * `share` (0-100) draws a thin indicator showing this figure's portion of all requests.
 */
function StatCard({ label, value, caption, share, tone = "forest", icon: Icon }) {
  const styles = TONES[tone];

  return (
    <article className="flex flex-col rounded-md border border-ink/10 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xs font-medium uppercase tracking-wider text-ink/65">{label}</h3>
        {Icon && <Icon aria-hidden="true" className="h-4 w-4 text-mute" />}
      </div>

      <p className={`mt-3 font-serif text-5xl font-medium leading-none tabular-nums ${styles.number}`}>
        {value}
      </p>

      <p className="mt-3 text-sm text-ink/65">{caption}</p>

      {share !== undefined && (
        <div className="mt-4">
          <div
            role="img"
            aria-label={`${share}% of all requests`}
            className="h-1 w-full overflow-hidden rounded-full bg-ink/10"
          >
            <div className={`h-full rounded-full ${styles.bar}`} style={{ width: `${share}%` }} />
          </div>
          <p className="mt-1.5 text-xs text-ink/55 tabular-nums">{share}% of all requests</p>
        </div>
      )}
    </article>
  );
}

export default StatCard;
