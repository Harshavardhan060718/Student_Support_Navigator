import { RotateCcw, Search } from "lucide-react";
import { useMemo, useState } from "react";
import ActivityTimeline from "../components/ActivityTimeline";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import SelectField from "../components/SelectField";
import { fieldClass, labelClass } from "../components/formStyles";
import { ACTION_TYPES } from "../data/referenceData";
import { formatLongDate, toLocalDateKey } from "../utils/format";

const DEFAULT_FILTERS = { query: "", action: "all", from: "", to: "" };

const ACTION_OPTIONS = [
  { value: "all", label: "All actions" },
  ...Object.entries(ACTION_TYPES).map(([value, label]) => ({ value, label })),
];

function filterEvents(events, { query, action, from, to }) {
  const needle = query.trim().toLowerCase();

  return events.filter((event) => {
    if (action !== "all" && event.type !== action) return false;

    const dateKey = toLocalDateKey(event.timestamp);
    if (from && dateKey < from) return false;
    if (to && dateKey > to) return false;

    if (!needle) return true;
    return [event.requestId, event.studentName, event.actor].some((field) => field.toLowerCase().includes(needle));
  });
}

// Events arrive newest-first, so insertion order keeps each day's group sorted.
function groupByDay(events) {
  const groups = new Map();
  events.forEach((event) => {
    const key = toLocalDateKey(event.timestamp);
    if (!groups.has(key)) groups.set(key, { key, label: formatLongDate(event.timestamp), events: [] });
    groups.get(key).events.push(event);
  });
  return [...groups.values()];
}

function ActivityHistory({ activityLog, onViewRequest }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const setFilter = (key) => (value) => setFilters((current) => ({ ...current, [key]: value }));
  const hasActive = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);

  const visibleEvents = useMemo(() => filterEvents(activityLog, filters), [activityLog, filters]);
  const groups = useMemo(() => groupByDay(visibleEvents), [visibleEvents]);

  return (
    <div className="space-y-6">
      <section aria-label="Filter activity" className="rounded-md border border-ink/10 bg-white p-5">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))_auto] xl:items-end">
          <div>
            <label htmlFor="history-search" className={labelClass}>
              Search
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute"
              />
              <input
                id="history-search"
                type="search"
                value={filters.query}
                onChange={(event) => setFilter("query")(event.target.value)}
                placeholder="Request ID, student or staff"
                className={`${fieldClass} pl-9`}
              />
            </div>
          </div>

          <SelectField
            id="history-action"
            label="Action type"
            value={filters.action}
            onChange={setFilter("action")}
            options={ACTION_OPTIONS}
          />

          <div>
            <label htmlFor="history-from" className={labelClass}>
              From date
            </label>
            <input
              id="history-from"
              type="date"
              value={filters.from}
              max={filters.to || undefined}
              onChange={(event) => setFilter("from")(event.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="history-to" className={labelClass}>
              To date
            </label>
            <input
              id="history-to"
              type="date"
              value={filters.to}
              min={filters.from || undefined}
              onChange={(event) => setFilter("to")(event.target.value)}
              className={fieldClass}
            />
          </div>

          {hasActive && (
            <Button variant="ghost" icon={RotateCcw} onClick={() => setFilters(DEFAULT_FILTERS)}>
              Clear
            </Button>
          )}
        </div>
      </section>

      <p aria-live="polite" className="text-sm tabular-nums text-ink/65">
        {visibleEvents.length} of {activityLog.length} updates
      </p>

      {groups.length === 0 ? (
        <div className="rounded-md border border-ink/10 bg-white">
          <EmptyState
            title="No activity found"
            message="No updates match these filters. Try widening the date range or choosing a different action."
            action={
              <Button variant="secondary" onClick={() => setFilters(DEFAULT_FILTERS)}>
                Clear filters
              </Button>
            }
          />
        </div>
      ) : (
        groups.map((group) => (
          <section key={group.key} aria-label={group.label} className="rounded-md border border-ink/10 bg-white p-5 sm:p-6">
            <h2 className="mb-5 font-serif text-lg text-ink">{group.label}</h2>
            <ActivityTimeline events={group.events} onViewRequest={onViewRequest} />
          </section>
        ))
      )}
    </div>
  );
}

export default ActivityHistory;
