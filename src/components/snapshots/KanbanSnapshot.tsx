import { useFilteredData } from '../../hooks/useFilteredData';
import { USERS } from '../../data/users';
import { PRODUCT_AREAS } from '../../data/productAreas';
import type { IssueStatus } from '../../types/data';

const COLUMNS: { id: IssueStatus; title: string; color: string; bg: string; headerBg: string }[] = [
  { id: 'new', title: 'New', color: 'text-slate-600', bg: 'bg-slate-50', headerBg: 'bg-slate-100' },
  { id: 'in_progress', title: 'In Progress', color: 'text-blue-700', bg: 'bg-blue-50', headerBg: 'bg-blue-100' },
  { id: 'under_review', title: 'Under Review', color: 'text-amber-700', bg: 'bg-amber-50', headerBg: 'bg-amber-100' },
  { id: 'resolved', title: 'Resolved', color: 'text-green-700', bg: 'bg-green-50', headerBg: 'bg-green-100' },
];

const PRIORITY_DOTS: Record<string, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-amber-400',
  low: 'bg-slate-400',
};

export function KanbanSnapshot() {
  const { filteredIssues } = useFilteredData();

  const grouped = COLUMNS.map(col => ({
    ...col,
    issues: filteredIssues.filter(i => i.status === col.id).slice(0, 5),
    total: filteredIssues.filter(i => i.status === col.id).length,
  }));

  return (
    <div className="flex gap-3 p-4 min-w-[900px] bg-slate-50 min-h-[400px]">
      {grouped.map(col => (
        <div key={col.id} className="flex-1 flex flex-col min-w-0">
          {/* Column header */}
          <div className={`flex items-center gap-2 px-3 py-2 rounded-t-lg ${col.headerBg}`}>
            <span className={`text-xs font-semibold ${col.color}`}>{col.title}</span>
            <span className={`ml-auto text-xs font-bold ${col.color} bg-white/70 rounded-full px-1.5 py-0.5`}>{col.total}</span>
          </div>

          {/* Cards */}
          <div className={`flex-1 ${col.bg} rounded-b-lg p-2 space-y-2`}>
            {col.issues.map(issue => {
              const assignee = issue.assigneeId ? USERS.find(u => u.id === issue.assigneeId) : null;
              const area = PRODUCT_AREAS.find(a => a.id === issue.productAreaId);
              const daysOpen = Math.ceil((new Date('2026-03-26').getTime() - new Date(issue.submittedAt).getTime()) / (1000 * 60 * 60 * 24));

              return (
                <div key={issue.id} className="bg-white rounded-lg border border-slate-200 p-2.5 hover:shadow-sm transition-shadow cursor-pointer">
                  {/* Priority dot + title */}
                  <div className="flex gap-1.5 items-start mb-2">
                    <span className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${PRIORITY_DOTS[issue.priority]}`} />
                    <p className="text-xs font-medium text-slate-700 leading-snug line-clamp-2">{issue.title}</p>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {area && (
                      <span
                        className="text-[10px] font-medium px-1.5 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: area.color + 'cc' }}
                      >
                        {area.name.split(' ')[0]}
                      </span>
                    )}
                    <span className="text-[10px] text-slate-400 ml-auto">{daysOpen}d</span>
                    {assignee && (
                      <div
                        className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[8px] font-bold"
                        style={{ backgroundColor: assignee.color }}
                        title={assignee.name}
                      >
                        {assignee.initials[0]}
                      </div>
                    )}
                    {!assignee && (
                      <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center" title="Unassigned">
                        <span className="text-[8px] text-slate-400">?</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {col.total > 5 && (
              <button className="w-full text-center text-[10px] text-slate-400 hover:text-indigo-500 py-1.5 rounded-lg border border-dashed border-slate-200 hover:border-indigo-300 transition-colors">
                +{col.total - 5} more
              </button>
            )}

            {col.total === 0 && (
              <div className="text-center text-[10px] text-slate-300 py-4">No issues</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
