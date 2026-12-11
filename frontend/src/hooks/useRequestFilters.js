import { useCallback, useState } from "react";
import { DEFAULT_FILTERS, hasActiveFilters } from "../utils/requestFilters";

export function useRequestFilters(initialFilters = {}) {
  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS, ...initialFilters });

  const setFilter = useCallback((key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters((current) => ({ ...DEFAULT_FILTERS, sort: current.sort }));
  }, []);

  return { filters, setFilter, resetFilters, hasActive: hasActiveFilters(filters) };
}
