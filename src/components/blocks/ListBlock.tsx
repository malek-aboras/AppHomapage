import { Check } from 'lucide-react';
import type { ListBlock as ListBlockType } from '../../types/blocks';

function renderItem(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-slate-800">{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

export function ListBlock({ block }: { block: ListBlockType }) {
  const { variant, items } = block;

  if (variant === 'numbered') {
    return (
      <ol className="mb-4 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-sm text-slate-600">
            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center mt-0.5">
              {i + 1}
            </span>
            <span className="leading-relaxed">{renderItem(item)}</span>
          </li>
        ))}
      </ol>
    );
  }

  if (variant === 'check') {
    return (
      <ul className="mb-4 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-sm text-slate-600">
            <Check size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
            <span className="leading-relaxed">{renderItem(item)}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="mb-4 space-y-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 text-sm text-slate-600">
          <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5" />
          <span className="leading-relaxed">{renderItem(item)}</span>
        </li>
      ))}
    </ul>
  );
}
