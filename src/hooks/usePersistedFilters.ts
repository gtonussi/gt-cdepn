import { useState, useEffect } from "react";
import type { FilterState } from "../types";

const FILTER_STORAGE_KEY = "seller-console-filters";

const defaultFilters: FilterState = {
  search: "",
  status: "",
  sortField: "score",
  sortOrder: "desc",
};

export const usePersistedFilters = () => {
  const [filters, setFilters] = useState<FilterState>(() => {
    try {
      const saved = localStorage.getItem(FILTER_STORAGE_KEY);
      return saved
        ? { ...defaultFilters, ...JSON.parse(saved) }
        : defaultFilters;
    } catch {
      return defaultFilters;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(filters));
    } catch {
      // Ignore localStorage errors
    }
  }, [filters]);

  return [filters, setFilters] as const;
};
