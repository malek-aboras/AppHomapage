import { ExternalLink, Table2, Columns3, Calendar, GanttChart, Map, GitBranch } from 'lucide-react';
import type { ViewSnapshotBlock } from '../../types/blocks';
import { KanbanSnapshot } from './KanbanSnapshot';
import { TableSnapshot } from './TableSnapshot';
import { TimelineSnapshot } from './TimelineSnapshot';

const VIEW_ICONS = {
  kanban: Columns3,
  table: Table2,
  calendar: Calendar,
  timeline: GanttChart,
  map: Map,
  org_chart: GitBranch,
};

const VIEW_LABELS = {
  kanban: 'Kanban',
  table: 'Table',
  calendar: 'Calendar',
  timeline: 'Timeline',
  map: 'Map',
  org_chart: 'Org Chart',
};

const SCALE = 0.58;

export function ViewSnapshotFrame({ block }: { block: ViewSnapshotBlock }) {
  const Icon = VIEW_ICONS[block.viewType];

  const renderInner = () => {
    switch (block.viewType) {
      case 'kanban': return <KanbanSnapshot />;
      case 'table': return <TableSnapshot />;
      case 'timeline': return <TimelineSnapshot />;
      default: return (
        <div className="min-w-[900px] min-h-[300px] flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <Icon size={32} className="text-slate-300 mx-auto mb-2" />
            <p className="text-sm text-slate-400">{VIEW_LABELS[block.viewType]} view preview</p>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Frame header */}
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-slate-100 bg-slate-50/60">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-white border border-slate-200 flex items-center justify-center">
            <Icon size={13} className="text-indigo-500" />
          </div>
          <span className="text-sm font-semibold text-slate-700">{block.title}</span>
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{VIEW_LABELS[block.viewType]}</span>
        </div>
        <a href="#" className="ml-auto flex items-center gap-1 text-xs text-indigo-500 hover:text-indigo-700 transition-colors">
          Open full view <ExternalLink size={11} />
        </a>
      </div>

      {/* Description */}
      {block.description && (
        <div className="px-4 py-2 bg-slate-50/40 border-b border-slate-100">
          <p className="text-xs text-slate-400">{block.description}</p>
        </div>
      )}

      {/* Scaled snapshot */}
      <div className="overflow-hidden" style={{ height: 260 }}>
        <div
          style={{
            transform: `scale(${SCALE})`,
            transformOrigin: 'top left',
            width: `${100 / SCALE}%`,
            pointerEvents: 'none',
          }}
        >
          {renderInner()}
        </div>
      </div>
    </div>
  );
}
