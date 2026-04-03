import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { StackedBarBlock } from '../../types/blocks';
import { ReportFrame } from './ReportFrame';
import { useFilteredData } from '../../hooks/useFilteredData';
import { PRODUCT_AREAS } from '../../data/productAreas';

export function StackedBarReport({ block }: { block: StackedBarBlock }) {
  const { derivedMetrics } = useFilteredData();

  // Build stacked data: statuses per area
  const data = PRODUCT_AREAS.map(area => {
    const byStatus = derivedMetrics.issuesByStatus.reduce((acc, s) => {
      acc[s.status] = 0;
      return acc;
    }, {} as Record<string, number>);

    // Count issues for this area by status from issuesByArea
    // (simplified: use openCount vs closedCount)
    const areaData = derivedMetrics.issuesByArea.find(a => a.areaId === area.id);
    return {
      name: area.name.replace(' / ', '/'),
      Open: areaData?.openCount ?? 0,
      Resolved: areaData ? areaData.count - areaData.openCount : 0,
    };
  }).filter(d => d.Open > 0 || d.Resolved > 0);

  return (
    <ReportFrame title={block.title} subtitle={block.subtitle}>
      <ResponsiveContainer width="100%" height={block.height ?? 220}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
          <Legend iconType="square" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="Open" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
          <Bar dataKey="Resolved" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ReportFrame>
  );
}
