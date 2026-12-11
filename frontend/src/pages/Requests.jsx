import { useMemo } from "react";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import RequestFilters from "../components/RequestFilters";
import RequestTable from "../components/RequestTable";
import { useRequestFilters } from "../hooks/useRequestFilters";
import { filterRequests } from "../utils/requestFilters";

function Requests({ requests, initialQuery = "", onViewRequest }) {
  const { filters, setFilter, resetFilters, hasActive } = useRequestFilters({ query: initialQuery });
  const visible = useMemo(() => filterRequests(requests, filters), [requests, filters]);

  return (
    <section aria-labelledby="requests-heading" className="overflow-hidden rounded-md border border-ink/10 bg-white">
      <div className="space-y-4 border-b border-ink/10 p-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="requests-heading" className="font-serif text-xl text-ink">
            All requests
          </h2>
          <p aria-live="polite" className="text-sm tabular-nums text-ink/65">
            Showing {visible.length} of {requests.length}
          </p>
        </div>
        <RequestFilters
          idPrefix="requests"
          showSort
          filters={filters}
          onChange={setFilter}
          onReset={resetFilters}
          hasActive={hasActive}
        />
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="No requests found"
          message="Nothing matches your search and filters. Check the spelling of the name or ID, or clear the filters."
          action={
            <Button variant="secondary" onClick={resetFilters}>
              Clear search and filters
            </Button>
          }
        />
      ) : (
        <RequestTable requests={visible} onView={onViewRequest} />
      )}
    </section>
  );
}

export default Requests;
