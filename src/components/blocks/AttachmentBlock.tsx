import { FileText, FileImage, File, Download } from 'lucide-react';
import type { AttachmentBlock as AttachmentBlockType } from '../../types/blocks';
import type { Attachment } from '../../types/data';

function FileIcon({ type }: { type: Attachment['type'] }) {
  if (type === 'pdf') return <FileText size={16} className="text-red-500" />;
  if (type === 'image') return <FileImage size={16} className="text-blue-500" />;
  if (type === 'doc') return <FileText size={16} className="text-blue-600" />;
  if (type === 'sheet') return <FileText size={16} className="text-green-600" />;
  return <File size={16} className="text-slate-400" />;
}

function formatSize(kb: number) {
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`;
  return `${kb} KB`;
}

export function AttachmentBlock({ block }: { block: AttachmentBlockType }) {
  return (
    <div className="mb-4 space-y-2">
      {block.attachments.map(att => (
        <div
          key={att.id}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-slate-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/40 transition-colors group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-md bg-slate-100 flex items-center justify-center flex-shrink-0">
            <FileIcon type={att.type} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-700 truncate group-hover:text-indigo-700">{att.name}</p>
            <p className="text-xs text-slate-400">{formatSize(att.sizeKb)}</p>
          </div>
          <Download size={14} className="text-slate-400 group-hover:text-indigo-500 flex-shrink-0 transition-colors" />
        </div>
      ))}
    </div>
  );
}
