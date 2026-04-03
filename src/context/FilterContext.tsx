import { createContext, useContext, useReducer, useMemo, type ReactNode } from 'react';
import type { GlobalFilters, FilterContextValue } from '../types/filters';
import { DEFAULT_FILTERS } from '../types/filters';

type FilterAction =
  | { type: 'SET_FILTER'; key: keyof GlobalFilters; value: GlobalFilters[keyof GlobalFilters] }
  | { type: 'RESET' };

function filterReducer(state: GlobalFilters, action: FilterAction): GlobalFilters {
  switch (action.type) {
    case 'SET_FILTER':
      return { ...state, [action.key]: action.value };
    case 'RESET':
      return { ...DEFAULT_FILTERS, dateRange: { from: null, to: null } };
    default:
      return state;
  }
}

const FilterContext = createContext<FilterContextValue | null>(null);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, dispatch] = useReducer(filterReducer, DEFAULT_FILTERS);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.statuses.length) count++;
    if (filters.assigneeIds.length) count++;
    if (filters.productAreaIds.length) count++;
    if (filters.priorities.length) count++;
    if (filters.dateRange.from || filters.dateRange.to) count++;
    return count;
  }, [filters]);

  const value: FilterContextValue = useMemo(() => ({
    filters,
    setFilter: (key, value) => dispatch({ type: 'SET_FILTER', key, value }),
    resetFilters: () => dispatch({ type: 'RESET' }),
    activeFilterCount,
  }), [filters, activeFilterCount]);

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters(): FilterContextValue {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error('useFilters must be used within FilterProvider');
  return ctx;
}
