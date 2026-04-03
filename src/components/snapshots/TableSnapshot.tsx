import { useFilteredData } from '../../hooks/useFilteredData';
import { USERS } from '../../data/users';
import { PRODUCT_AREAS } from '../../data/productAreas';
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../../types/blocks';

export function TableSnapshot() {
  const { derivedMetrics } = useFilteredData();
  const issues = derivedMetrics.recentIssues;

  return (
    <div className="min-w-[900px] bg-white">
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            {['#', 'Title', 'Status', 'Priority', 'Product Area', 'Assignee', 'Submitted'].map(h => (
              <th key={h} className="px-3 py-2.5 text-left font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {issues.map((issue, idx) => {
            const assignee = issue.assigneeId ? USERS.find(u => u.id === issue.assigneeId) : null;
            const area = PRODUCT_AREAS.find(a => a.id === issue.productAreaId);
            const statusCfg = STATUS_CONFIG[issue.status];
            const priorityCfg = PRIORITY_CONFIG[issue.priority];
            const date = new Date(issue.submittedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

            return (
              <tr key={issue.id} className={`hover:bg-indigo-50/30 cursor-pointer transition-colors ${idx % 2 === 1 ? 'bg-slate-50/40' : ''}`}>
                <td className="px-3 py-2 text-slate-400 font-mono">{issue.id.replace('i', '')}</td>
                <td className="px-3 py-2 max-w-[240px]">
                  <p className="text-slate-700 font-medium truncate">{issue.title}</p>
                </td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full font-medium ${statusCfg.color} ${statusCfg.bg}`}>
                    {statusCfg.label}
                  </span>
                </td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-medium ${priorityCfg.color} ${priorityCfg.bg}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${priorityCfg.dot}`} />
                    {priorityCfg.label}
                  </span>
                </td>
                <td className="px-3 py-2 whitespace-nowrap">
                  {area && (
                    <span className="inline-flex items-center gap-1 text-slate-600">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: area.color }} />
                      {area.name}
                    </span>
                  )}
                </td>
                <td className="px-3 py-2 whitespace-nowrap">
                  {assignee ? (
                    <span className="inline-flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-bold" style={{ backgroundColor: assignee.color }}>
                        {assignee.initials[0]}
                      </div>
                      <span className="text-slate-600">{assignee.name.split(' ')[0]}</span>
                    </span>
                  ) : (
                    <span className="text-slate-300">—</span>
                  )}
                </td>
                <td className="px-3 py-2 text-slate-400 whitespace-nowrap">{date}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {issues.length === 0 && (
        <div className="text-center text-sm text-slate-400 py-12">
          No issues match the current filters.
        </div>
      )}
    </div>
  );
}
