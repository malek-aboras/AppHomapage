import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import type { LineChartBlock } from '../../types/blocks';
import { ReportFrame } from './ReportFrame';
import { useFilteredData } from '../../hooks/useFilteredData';

export function LineChartReport({ block }: { block: LineChartBlock }) {
  const { derivedMetrics } = useFilteredData();

  const data = derivedMetrics.issuesOverTime;

  if (data.every(d => d.count === 0)) {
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
      <ResponsiveContainer width="100%" height={block.height ?? 200}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
          />
          <Area type="monotone" dataKey="count" name="Issues" stroke="#6366f1" strokeWidth={2} fill="url(#lineGrad)" dot={{ r: 3, fill: '#6366f1', strokeWidth: 0 }} activeDot={{ r: 5, fill: '#6366f1' }} />
        </AreaChart>
      </ResponsiveContainer>
    </ReportFrame>
  );
}
