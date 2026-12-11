const STATUS_STYLES = {
  Submitted: "bg-ink/5 text-ink/70 ring-ink/15",
  Assigned: "bg-forest/10 text-forest ring-forest/25",
  "In Progress": "bg-olive/15 text-olive-dark ring-olive/35",
  Resolved: "bg-sage/30 text-sage-dark ring-sage",
};

const URGENCY_STYLES = {
  High: "bg-terracotta/15 text-clay ring-terracotta/40",
  Medium: "bg-honey/15 text-honey-dark ring-honey/40",
  Low: "bg-sage/25 text-sage-dark ring-sage/70",
};

const BASE =
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm px-2 py-0.5 text-xs font-medium ring-1 ring-inset";

function Dot() {
  return <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />;
}

export function StatusBadge({ status }) {
  return (
    <span className={`${BASE} ${STATUS_STYLES[status] ?? STATUS_STYLES.Submitted}`}>
      <Dot />
      {status}
    </span>
  );
}

export function UrgencyBadge({ urgency }) {
  return (
    <span className={`${BASE} ${URGENCY_STYLES[urgency] ?? URGENCY_STYLES.Low}`}>
      <Dot />
      {urgency}
    </span>
  );
}

export default StatusBadge;
