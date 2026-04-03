import { Filter, X, RotateCcw } from 'lucide-react';
import { useFilters } from '../../context/FilterContext';
import { PRODUCT_AREAS } from '../../data/productAreas';
import { USERS } from '../../data/users';
import type { IssueStatus, Priority } from '../../types/data';

const STATUSES: { value: IssueStatus; label: string; color: string }[] = [
  { value: 'new', label: 'New', color: 'bg-slate-100 text-slate-700' },
  { value: 'in_progress', label: 'In Progress', color: 'bg-blue-100 text-blue-700' },
  { value: 'under_review', label: 'Under Review', color: 'bg-amber-100 text-amber-700' },
  { value: 'resolved', label: 'Resolved', color: 'bg-green-100 text-green-700' },
  { value: 'closed', label: 'Closed', color: 'bg-slate-100 text-slate-500' },
];

const PRIORITIES: { value: Priority; label: string; dot: string }[] = [
  { value: 'critical', label: 'Critical', dot: 'bg-red-500' },
  { value: 'high', label: 'High', dot: 'bg-orange-500' },
  { value: 'medium', label: 'Medium', dot: 'bg-amber-400' },
  { value: 'low', label: 'Low', dot: 'bg-slate-400' },
];

function MultiChipFilter<T extends string>({
  label,
  options,
  selected,
  onChange,
  renderOption,
}: {
  label: string;
  options: { value: T; label: string }[];
  selected: T[];
  onChange: (val: T[]) => void;
  renderOption?: (opt: { value: T; label: string }) => React.ReactNode;
}) {
  const toggle = (val: T) => {
    onChange(selected.includes(val) ? selected.filter(v => v !== val) : [...selected, val]);
  };

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <span className="text-xs font-medium text-slate-400 mr-0.5">{label}</span>
      {options.map(opt => {
        const active = selected.includes(opt.value);
        return (
          <button
            key={opt.value}
            onClick={() => toggle(opt.value)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
              active
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
            }`}
          >
            {renderOption ? renderOption(opt) : opt.label}
            {active && <X size={10} className="ml-0.5" />}
          </button>
        );
      })}
    </div>
  );
}

export function GlobalFilterBar() {
  const { filters, setFilter, resetFilters, activeFilterCount } = useFilters();

  const assigneeOptions = USERS.filter(u => u.role !== 'admin').map(u => ({
    value: u.id,
    label: u.name,
  }));

  const areaOptions = PRODUCT_AREAS.map(a => ({
    value: a.id,
    label: a.name,
    color: a.color,
  }));

  return (
    <div className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      {/* Header row */}
      <div className="max-w-5xl mx-auto px-6 py-2.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Filter size={14} />
            <span className="text-xs font-semibold text-slate-600">Filter</span>
            {activeFilterCount > 0 && (
              <span className="bg-indigo-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </div>

          <div className="h-4 w-px bg-slate-200" />

          {/* Status */}
          <MultiChipFilter
            label="Status"
            options={STATUSES}
            selected={filters.statuses}
            onChange={v => setFilter('statuses', v)}
            renderOption={opt => {
              const cfg = STATUSES.find(s => s.value === opt.value)!;
              return <span>{opt.label}</span>;
            }}
          />

          <div className="h-4 w-px bg-slate-200" />

          {/* Priority */}
          <MultiChipFilter
            label="Priority"
            options={PRIORITIES}
            selected={filters.priorities}
            onChange={v => setFilter('priorities', v)}
            renderOption={opt => {
              const cfg = PRIORITIES.find(p => p.value === opt.value)!;
              return (
                <>
                  <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot} ${filters.priorities.includes(opt.value) ? 'bg-white' : ''}`} />
                  {opt.label}
                </>
              );
            }}
          />

          <div className="h-4 w-px bg-slate-200" />

          {/* Product Area */}
          <MultiChipFilter
            label="Area"
            options={areaOptions}
            selected={filters.productAreaIds}
            onChange={v => setFilter('productAreaIds', v)}
            renderOption={opt => {
              const area = areaOptions.find(a => a.value === opt.value)!;
              return (
                <>
                  <span
                    className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${filters.productAreaIds.includes(opt.value) ? 'bg-white' : ''}`}
                    style={!filters.productAreaIds.includes(opt.value) ? { backgroundColor: area.color } : {}}
                  />
                  {opt.label}
                </>
              );
            }}
          />

          {activeFilterCount > 0 && (
            <>
              <div className="h-4 w-px bg-slate-200 ml-auto" />
              <button
                onClick={resetFilters}
                className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 transition-colors"
              >
                <RotateCcw size={12} />
                Reset
              </button>
            </>
          )}

          {activeFilterCount === 0 && <div className="ml-auto" />}

          <span className="text-xs text-slate-400 whitespace-nowrap">
            Affects all reactive blocks below
          </span>
        </div>
      </div>
    </div>
  );
}
