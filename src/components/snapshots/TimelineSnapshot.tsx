import { useFilteredData } from '../../hooks/useFilteredData';
import { USERS } from '../../data/users';
import { PRODUCT_AREAS } from '../../data/productAreas';

const PRIORITY_COLORS: Record<string, string> = {
  critical: '#ef4444',
  high: '#f97316',
  medium: '#f59e0b',
  low: '#94a3b8',
};

const WEEK_LABELS = ['Mar 1', 'Mar 8', 'Mar 15', 'Mar 22', 'Mar 29', 'Apr 5', 'Apr 12', 'Apr 19'];
const TIMELINE_START = new Date('2026-03-01');
const TIMELINE_END = new Date('2026-04-19');
const TOTAL_DAYS = (TIMELINE_END.getTime() - TIMELINE_START.getTime()) / (1000 * 60 * 60 * 24);

function dateToPercent(dateStr: string) {
  const d = new Date(dateStr);
  const diff = (d.getTime() - TIMELINE_START.getTime()) / (1000 * 60 * 60 * 24);
  return Math.max(0, Math.min(100, (diff / TOTAL_DAYS) * 100));
}

export function TimelineSnapshot() {
  const { filteredIssues } = useFilteredData();

  const items = filteredIssues
    .filter(i => i.dueDate && (i.status === 'new' || i.status === 'in_progress' || i.status === 'under_review'))
    .slice(0, 8);

  return (
    <div className="min-w-[900px] bg-white p-4">
      {/* Header row */}
      <div className="flex mb-3">
        <div className="w-48 flex-shrink-0" />
        <div className="flex-1 relative">
          {WEEK_LABELS.map((label, i) => (
            <div
              key={i}
              className="absolute top-0 text-[10px] text-slate-400 font-medium -translate-x-1/2"
              style={{ left: `${(i / (WEEK_LABELS.length - 1)) * 100}%` }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Grid lines + rows */}
      <div className="mt-4 space-y-2">
        {items.length === 0 && (
          <div className="text-center text-sm text-slate-400 py-8">No open issues with due dates.</div>
        )}
        {items.map(issue => {
          const area = PRODUCT_AREAS.find(a => a.id === issue.productAreaId);
          const assignee = issue.assigneeId ? USERS.find(u => u.id === issue.assigneeId) : null;
          const startPct = dateToPercent(issue.submittedAt);
          const endPct = dateToPercent(issue.dueDate!);
          const width = Math.max(endPct - startPct, 2);

          return (
            <div key={issue.id} className="flex items-center gap-0">
              {/* Label */}
              <div className="w-48 flex-shrink-0 pr-3">
                <p className="text-xs text-slate-700 font-medium truncate">{issue.title}</p>
                <p className="text-[10px] text-slate-400 truncate">{area?.name}</p>
              </div>

              {/* Bar track */}
              <div className="flex-1 relative h-7 bg-slate-50 rounded border border-slate-100">
                {/* Week lines */}
                {WEEK_LABELS.map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-0 bottom-0 w-px bg-slate-200"
                    style={{ left: `${(i / (WEEK_LABELS.length - 1)) * 100}%` }}
                  />
                ))}
                {/* Today line */}
                <div className="absolute top-0 bottom-0 w-0.5 bg-red-400 z-10" style={{ left: `${dateToPercent('2026-03-26')}%` }} />

                {/* Bar */}
                <div
                  className="absolute top-1.5 bottom-1.5 rounded flex items-center px-1.5 overflow-hidden"
                  style={{
                    left: `${startPct}%`,
                    width: `${width}%`,
                    backgroundColor: PRIORITY_COLORS[issue.priority] + '33',
                    borderLeft: `3px solid ${PRIORITY_COLORS[issue.priority]}`,
                  }}
                >
                  <span className="text-[9px] font-semibold truncate" style={{ color: PRIORITY_COLORS[issue.priority] }}>
                    {issue.title.split(' ').slice(0, 3).join(' ')}
                  </span>
                  {assignee && (
                    <div
                      className="ml-auto w-4 h-4 rounded-full flex items-center justify-center text-white text-[7px] font-bold flex-shrink-0"
                      style={{ backgroundColor: assignee.color }}
                    >
                      {assignee.initials[0]}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Today legend */}
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
        <div className="w-0.5 h-3 bg-red-400 flex-shrink-0" />
        <span className="text-[10px] text-red-400 font-medium">Today (Mar 26)</span>
      </div>
    </div>
  );
}
