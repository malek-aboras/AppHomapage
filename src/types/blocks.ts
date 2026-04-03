import type { Attachment, IssueStatus, Priority } from './data';
import type { GlobalFilters } from './filters';

export type ViewSnapshotType = 'kanban' | 'table' | 'calendar' | 'timeline' | 'map' | 'org_chart';
export type DataSource = 'issues' | 'product_areas' | 'it_support';
export type ChartDataKey = 'issues_by_area' | 'issues_by_priority' | 'issues_over_time' | 'issues_by_status';
export type KpiValueKey = 'total_issues' | 'open_issues' | 'areas_count' | 'avg_resolution_days' | 'critical_count' | 'closed_issues';

interface BaseBlock {
  id: string;
}

export interface TextBlock extends BaseBlock {
  type: 'text';
  content: string;
}

export interface HeadingBlock extends BaseBlock {
  type: 'heading';
  level: 1 | 2 | 3;
  content: string;
  subtitle?: string;
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  src: string;
  alt: string;
  caption?: string;
  width?: 'full' | 'half' | 'third';
}

export interface ListBlock extends BaseBlock {
  type: 'list';
  variant: 'bullet' | 'numbered' | 'check';
  items: string[];
}

export interface CalloutBlock extends BaseBlock {
  type: 'callout';
  variant: 'warning' | 'info' | 'tip' | 'danger';
  title?: string;
  content: string;
}

export interface AttachmentBlock extends BaseBlock {
  type: 'attachment';
  attachments: Attachment[];
}

export interface StaticTableBlock extends BaseBlock {
  type: 'table';
  headers: string[];
  rows: string[][];
}

export interface FieldMentionBlock extends BaseBlock {
  type: 'field_mention';
  fieldName: string;
  listName: string;
  recordId?: string;
  displayValue: string;
  href?: string;
}

export interface ViewSnapshotBlock extends BaseBlock {
  type: 'view_snapshot';
  viewType: ViewSnapshotType;
  title: string;
  description?: string;
  dataSource: DataSource;
  groupByField?: string;
  filterOverride?: Partial<GlobalFilters>;
}

export interface KpiMetricConfig {
  id: string;
  label: string;
  valueKey: KpiValueKey;
  icon: string;
  color: 'blue' | 'green' | 'orange' | 'red' | 'purple' | 'slate';
  suffix?: string;
}

export interface KpiRowBlock extends BaseBlock {
  type: 'kpi_row';
  metrics: KpiMetricConfig[];
}

export interface BarChartBlock extends BaseBlock {
  type: 'bar_chart';
  title: string;
  subtitle?: string;
  dataKey: ChartDataKey;
  height?: number;
}

export interface PieChartBlock extends BaseBlock {
  type: 'pie_chart';
  title: string;
  subtitle?: string;
  dataKey: ChartDataKey;
  height?: number;
}

export interface StackedBarBlock extends BaseBlock {
  type: 'stacked_bar';
  title: string;
  subtitle?: string;
  dataKey: ChartDataKey;
  height?: number;
}

export interface LineChartBlock extends BaseBlock {
  type: 'line_chart';
  title: string;
  subtitle?: string;
  dataKey: ChartDataKey;
  height?: number;
}

export interface TableReportBlock extends BaseBlock {
  type: 'table_report';
  title: string;
  subtitle?: string;
  dataKey: ChartDataKey;
}

export interface GalleryReportBlock extends BaseBlock {
  type: 'gallery_report';
  title: string;
  subtitle?: string;
}

export interface GridReportBlock extends BaseBlock {
  type: 'grid_report';
  title: string;
  subtitle?: string;
}

export interface ChecklistItemConfig {
  id: string;
  label: string;
  description?: string;
  completionKey: string;
}

export interface OnboardingChecklistBlock extends BaseBlock {
  type: 'onboarding_checklist';
  title: string;
  items: ChecklistItemConfig[];
}

export interface DividerBlock extends BaseBlock {
  type: 'divider';
}

export interface SpacerBlock extends BaseBlock {
  type: 'spacer';
  size?: 'sm' | 'md' | 'lg';
}

export interface ChartRowBlock extends BaseBlock {
  type: 'chart_row';
  left: BarChartBlock | PieChartBlock | LineChartBlock | StackedBarBlock;
  right: BarChartBlock | PieChartBlock | LineChartBlock | StackedBarBlock;
}

export type AnyBlock =
  | TextBlock
  | HeadingBlock
  | ImageBlock
  | ListBlock
  | CalloutBlock
  | AttachmentBlock
  | StaticTableBlock
  | FieldMentionBlock
  | ViewSnapshotBlock
  | KpiRowBlock
  | BarChartBlock
  | PieChartBlock
  | StackedBarBlock
  | LineChartBlock
  | TableReportBlock
  | GalleryReportBlock
  | GridReportBlock
  | OnboardingChecklistBlock
  | DividerBlock
  | SpacerBlock
  | ChartRowBlock;

// Status config helper
export const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  new: { label: 'New', color: 'text-slate-600', bg: 'bg-slate-100' },
  in_progress: { label: 'In Progress', color: 'text-blue-700', bg: 'bg-blue-100' },
  under_review: { label: 'Under Review', color: 'text-amber-700', bg: 'bg-amber-100' },
  resolved: { label: 'Resolved', color: 'text-green-700', bg: 'bg-green-100' },
  closed: { label: 'Closed', color: 'text-slate-500', bg: 'bg-slate-100' },
};

export const PRIORITY_CONFIG: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  critical: { label: 'Critical', color: 'text-red-700', bg: 'bg-red-100', dot: 'bg-red-500' },
  high: { label: 'High', color: 'text-orange-700', bg: 'bg-orange-100', dot: 'bg-orange-500' },
  medium: { label: 'Medium', color: 'text-amber-700', bg: 'bg-amber-100', dot: 'bg-amber-400' },
  low: { label: 'Low', color: 'text-slate-600', bg: 'bg-slate-100', dot: 'bg-slate-400' },
};

// Re-export for convenience
export type { IssueStatus, Priority };
