import type { AnyBlock } from '../../types/blocks';
import { HeadingBlock } from './HeadingBlock';
import { TextBlock } from './TextBlock';
import { ListBlock } from './ListBlock';
import { CalloutBlock } from './CalloutBlock';
import { AttachmentBlock } from './AttachmentBlock';
import { TableBlock } from './TableBlock';
import { FieldMentionBlock } from './FieldMentionBlock';
import { Divider } from '../shared/Divider';
import { KpiRow } from '../reports/KpiRow';
import { BarChartReport } from '../reports/BarChartReport';
import { PieChartReport } from '../reports/PieChartReport';
import { LineChartReport } from '../reports/LineChartReport';
import { StackedBarReport } from '../reports/StackedBarReport';
import { OnboardingChecklist } from '../onboarding/OnboardingChecklist';
import { ViewSnapshotFrame } from '../snapshots/ViewSnapshotFrame';
import { ChartRow } from '../reports/ChartRow';

interface BlockRendererProps {
  block: AnyBlock;
}

export function BlockRenderer({ block }: BlockRendererProps) {
  switch (block.type) {
    case 'heading':
      return <HeadingBlock block={block} />;
    case 'text':
      return <TextBlock block={block} />;
    case 'list':
      return <ListBlock block={block} />;
    case 'callout':
      return <CalloutBlock block={block} />;
    case 'attachment':
      return <AttachmentBlock block={block} />;
    case 'table':
      return <TableBlock block={block} />;
    case 'field_mention':
      return <FieldMentionBlock block={block} />;
    case 'divider':
      return <Divider />;
    case 'spacer':
      return <div className={block.size === 'sm' ? 'h-4' : block.size === 'lg' ? 'h-12' : 'h-8'} />;
    case 'kpi_row':
      return <KpiRow block={block} />;
    case 'bar_chart':
      return <BarChartReport block={block} />;
    case 'pie_chart':
      return <PieChartReport block={block} />;
    case 'stacked_bar':
      return <StackedBarReport block={block} />;
    case 'line_chart':
      return <LineChartReport block={block} />;
    case 'chart_row':
      return <ChartRow block={block} />;
    case 'view_snapshot':
      return <ViewSnapshotFrame block={block} />;
    case 'onboarding_checklist':
      return <OnboardingChecklist block={block} />;
    case 'table_report':
    case 'gallery_report':
    case 'grid_report':
      return null; // Placeholder for future block types
    default:
      return null;
  }
}
