import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { PieChartBlock } from '../../types/blocks';
import { ReportFrame } from './ReportFrame';
import { useFilteredData } from '../../hooks/useFilteredData';

export function PieChartReport({ block }: { block: PieChartBlock }) {
  const { derivedMetrics } = useFilteredData();

  let data: { name: string; value: number; color: string }[] = [];

  if (block.dataKey === 'issues_by_priority') {
    data = derivedMetrics.issuesByPriority.map(p => ({
      name: p.label,
      value: p.count,
      color: p.color,
    }));
  } else if (block.dataKey === 'issues_by_status') {
    data = derivedMetrics.issuesByStatus.map(s => ({
      name: s.label,
      value: s.count,
      color: s.color,
    }));
  }

  if (data.length === 0) {
    return (
      <ReportFrame title={block.title} subtitle={block.subtitle}>
        <div className="h-32 flex items-center justify-center text-sm text-slate-400">
          No data matches the current filters.
        </div>
      </ReportFrame>
    );
  }

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <ReportFrame title={block.title} subtitle={block.subtitle}>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width="55%" height={block.height ?? 220}>
          <PieChart>
            <Pie
              data={data}
              cx="50%" cy="50%"
              innerRadius="55%"
              outerRadius="82%"
              dataKey="value"
              strokeWidth={2}
              stroke="#fff"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex-1 space-y-2">
          {data.map((entry, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: entry.color }} />
              <span className="text-xs text-slate-600 flex-1 truncate">{entry.name}</span>
              <span className="text-xs font-semibold text-slate-700">{entry.value}</span>
              <span className="text-xs text-slate-400">{total > 0 ? Math.round(entry.value / total * 100) : 0}%</span>
            </div>
          ))}
          <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
            <span className="text-xs text-slate-400 flex-1">Total</span>
            <span className="text-xs font-bold text-slate-700">{total}</span>
          </div>
        </div>
      </div>
    </ReportFrame>
  );
}
