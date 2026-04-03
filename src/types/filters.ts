import type { IssueStatus, Priority } from './data';

export interface GlobalFilters {
  statuses: IssueStatus[];
  assigneeIds: string[];
  dateRange: {
    from: string | null;
    to: string | null;
  };
  productAreaIds: string[];
  priorities: Priority[];
}

export interface FilterContextValue {
  filters: GlobalFilters;
  setFilter: <K extends keyof GlobalFilters>(key: K, value: GlobalFilters[K]) => void;
  resetFilters: () => void;
  activeFilterCount: number;
}

export const DEFAULT_FILTERS: GlobalFilters = {
  statuses: [],
  assigneeIds: [],
  dateRange: { from: null, to: null },
  productAreaIds: [],
  priorities: [],
};
