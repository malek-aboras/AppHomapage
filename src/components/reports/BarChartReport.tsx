import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { BarChartBlock } from '../../types/blocks';
import { ReportFrame } from './ReportFrame';
import { useFilteredData } from '../../hooks/useFilteredData';

export function BarChartReport({ block }: { block: BarChartBlock }) {
  const { derivedMetrics } = useFilteredData();

  let data: { name: string; value: number; color: string }[] = [];

  if (block.dataKey === 'issues_by_area') {
    data = derivedMetrics.issuesByArea.map(a => ({
      name: a.areaName.replace(' / ', '/'),
      value: a.count,
      color: a.color,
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

  return (
    <ReportFrame title={block.title} subtitle={block.subtitle}>
      <ResponsiveContainer width="100%" height={block.height ?? 220}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
            cursor={{ fill: '#f8fafc' }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={48}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ReportFrame>
  );
}
