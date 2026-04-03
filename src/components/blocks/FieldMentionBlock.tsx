import { ExternalLink, Database } from 'lucide-react';
import type { FieldMentionBlock as FieldMentionBlockType } from '../../types/blocks';

export function FieldMentionBlock({ block }: { block: FieldMentionBlockType }) {
  return (
    <div className="mb-4 flex items-center gap-3 flex-wrap">
      <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-indigo-200 bg-indigo-50">
        <Database size={13} className="text-indigo-500" />
        <span className="text-xs text-indigo-500 font-medium">{block.listName}</span>
        <span className="text-xs text-slate-400">·</span>
        <span className="text-xs font-semibold text-indigo-700">{block.fieldName}</span>
      </div>

      <a
        href={block.href || '#'}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors"
      >
        {block.displayValue}
        <ExternalLink size={11} />
      </a>
    </div>
  );
}
