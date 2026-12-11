import { ArrowRight, CheckCircle2, Clock3, Inbox, Loader2 } from "lucide-react";
import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import RequestFilters from "../components/RequestFilters";
import RequestTable from "../components/RequestTable";
import StatCard from "../components/StatCard";
import { useRequestFilters } from "../hooks/useRequestFilters";
import { formatLongDate, getFirstName, getGreeting } from "../utils/format";
import { filterRequests } from "../utils/requestFilters";

const RECENT_LIMIT = 6;

const percentOf = (part, total) => (total === 0 ? 0 : Math.round((part / total) * 100));

function buildSummaryLine({ unacknowledged, highUrgencyOpen }) {
  if (unacknowledged === 0 && highUrgencyOpen === 0) {
    return "Everything has been acknowledged and nothing urgent is waiting.";
  }
  const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;
  return `${plural(unacknowledged, "request")} awaiting acknowledgement, and ${highUrgencyOpen} open at high urgency.`;
}

function StaffDashboard({ requests, stats, staff, onViewRequest, onViewAll }) {
  // Lazy initialiser keeps "now" stable for the lifetime of this page.
  const [now] = useState(() => new Date());
  const { filters, setFilter, resetFilters, hasActive } = useRequestFilters();

  const matching = useMemo(() => filterRequests(requests, { ...filters, sort: "newest" }), [requests, filters]);
  const recent = matching.slice(0, RECENT_LIMIT);

  return (
    <div className="space-y-8">
      <section aria-labelledby="overview-greeting">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink/60">{formatLongDate(now)}</p>
        <h2 id="overview-greeting" className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">
          {getGreeting(now)}, {getFirstName(staff.name)}.
        </h2>
        <p className="mt-2 max-w-2xl text-ink/70">{buildSummaryLine(stats)}</p>
      </section>

      <section aria-label="Request summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total requests"
          value={stats.total}
          caption={`Across ${stats.categoryCount} categories`}
          tone="forest"
          icon={Inbox}
        />
        <StatCard
          label="Pending requests"
          value={stats.pending}
          caption={`${stats.submitted} submitted · ${stats.assigned} assigned`}
          share={percentOf(stats.pending, stats.total)}
          tone="terracotta"
          icon={Clock3}
        />
        <StatCard
          label="In progress"
          value={stats.inProgress}
          caption="Being worked on by a department"
          share={percentOf(stats.inProgress, stats.total)}
          tone="olive"
          icon={Loader2}
        />
        <StatCard
          label="Resolved"
          value={stats.resolved}
          caption="Concerns closed with the student"
          share={percentOf(stats.resolved, stats.total)}
          tone="sage"
          icon={CheckCircle2}
        />
      </section>

      <section aria-labelledby="recent-heading" className="overflow-hidden rounded-md border border-ink/10 bg-white">
        <div className="space-y-4 border-b border-ink/10 p-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 id="recent-heading" className="font-serif text-xl text-ink">
                Recent incoming requests
              </h2>
              <p className="text-sm text-ink/65">The latest concerns submitted by students.</p>
            </div>
            <Button variant="ghost" size="sm" onClick={onViewAll}>
              View all requests
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Button>
          </div>
          <RequestFilters
            idPrefix="overview"
            filters={filters}
            onChange={setFilter}
            onReset={resetFilters}
            hasActive={hasActive}
          />
        </div>

        {recent.length === 0 ? (
          <EmptyState
            title="No requests match"
            message="Try a different name or ID, or clear the filters to see everything."
            action={
              <Button variant="secondary" onClick={resetFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <>
            <RequestTable requests={recent} onView={onViewRequest} />
            {matching.length > RECENT_LIMIT && (
              <p className="border-t border-ink/10 px-5 py-3 text-sm text-ink/65">
                Showing the {RECENT_LIMIT} most recent of {matching.length} matching requests.
              </p>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default StaffDashboard;
