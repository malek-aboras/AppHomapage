import type { TextBlock as TextBlockType } from '../../types/blocks';

function renderMarkdown(text: string) {
  // Simple bold rendering: **text** → <strong>text</strong>
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-slate-800">{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

export function TextBlock({ block }: { block: TextBlockType }) {
  return (
    <p className="text-sm text-slate-600 leading-relaxed mb-4">
      {renderMarkdown(block.content)}
    </p>
  );
}
