import type { ChartRowBlock } from '../../types/blocks';
import { BarChartReport } from './BarChartReport';
import { PieChartReport } from './PieChartReport';
import { LineChartReport } from './LineChartReport';
import { StackedBarReport } from './StackedBarReport';

type ChartChild = ChartRowBlock['left'] | ChartRowBlock['right'];

function renderChart(block: ChartChild) {
  switch (block.type) {
    case 'bar_chart': return <BarChartReport block={block} />;
    case 'pie_chart': return <PieChartReport block={block} />;
    case 'line_chart': return <LineChartReport block={block} />;
    case 'stacked_bar': return <StackedBarReport block={block} />;
    default: return null;
  }
}

export function ChartRow({ block }: { block: ChartRowBlock }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
      {renderChart(block.left)}
      {renderChart(block.right)}
    </div>
  );
}
