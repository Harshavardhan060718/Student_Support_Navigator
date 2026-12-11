import { RotateCcw, Search } from "lucide-react";
import { CATEGORIES, STATUSES, URGENCIES } from "../data/referenceData";
import Button from "./Button";
import SelectField from "./SelectField";
import { fieldClass } from "./formStyles";

const withAll = (allLabel, values) => [{ value: "all", label: allLabel }, ...values];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "urgency", label: "Highest urgency" },
];

function RequestFilters({ filters, onChange, onReset, hasActive, showSort = false, idPrefix = "filters" }) {
  const selectClass = "min-w-[9rem] flex-1 lg:flex-none";

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="relative min-w-0 flex-1">
        <label htmlFor={`${idPrefix}-search`} className="sr-only">
          Search by student name or request ID
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute"
        />
        <input
          id={`${idPrefix}-search`}
          type="search"
          value={filters.query}
          onChange={(event) => onChange("query", event.target.value)}
          placeholder="Search by student name or request ID"
          className={`${fieldClass} pl-9`}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <SelectField
          id={`${idPrefix}-category`}
          label="Category"
          hideLabel
          className={selectClass}
          value={filters.category}
          onChange={(value) => onChange("category", value)}
          options={withAll("All categories", CATEGORIES.map((value) => ({ value, label: value })))}
        />
        <SelectField
          id={`${idPrefix}-urgency`}
          label="Urgency"
          hideLabel
          className={selectClass}
          value={filters.urgency}
          onChange={(value) => onChange("urgency", value)}
          options={withAll("All urgencies", URGENCIES.map((value) => ({ value, label: value })))}
        />
        <SelectField
          id={`${idPrefix}-status`}
          label="Status"
          hideLabel
          className={selectClass}
          value={filters.status}
          onChange={(value) => onChange("status", value)}
          options={withAll("All statuses", STATUSES.map((value) => ({ value, label: value })))}
        />
        {showSort && (
          <SelectField
            id={`${idPrefix}-sort`}
            label="Sort by"
            hideLabel
            className={selectClass}
            value={filters.sort}
            onChange={(value) => onChange("sort", value)}
            options={SORT_OPTIONS}
          />
        )}
        {hasActive && (
          <Button variant="ghost" icon={RotateCcw} onClick={onReset}>
            Clear
          </Button>
        )}
      </div>
    </div>
  );
}

export default RequestFilters;
