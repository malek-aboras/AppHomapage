import { AlertTriangle, Info, Lightbulb, AlertCircle } from 'lucide-react';
import type { CalloutBlock as CalloutBlockType } from '../../types/blocks';

const VARIANTS = {
  warning: {
    border: 'border-amber-400',
    bg: 'bg-amber-50',
    icon: AlertTriangle,
    iconColor: 'text-amber-500',
    titleColor: 'text-amber-800',
    textColor: 'text-amber-700',
  },
  info: {
    border: 'border-blue-400',
    bg: 'bg-blue-50',
    icon: Info,
    iconColor: 'text-blue-500',
    titleColor: 'text-blue-800',
    textColor: 'text-blue-700',
  },
  tip: {
    border: 'border-green-400',
    bg: 'bg-green-50',
    icon: Lightbulb,
    iconColor: 'text-green-500',
    titleColor: 'text-green-800',
    textColor: 'text-green-700',
  },
  danger: {
    border: 'border-red-500',
    bg: 'bg-red-50',
    icon: AlertCircle,
    iconColor: 'text-red-500',
    titleColor: 'text-red-800',
    textColor: 'text-red-700',
  },
};

function renderMarkdown(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

export function CalloutBlock({ block }: { block: CalloutBlockType }) {
  const cfg = VARIANTS[block.variant];
  const Icon = cfg.icon;

  return (
    <div className={`flex gap-3 px-4 py-3.5 rounded-lg border-l-4 ${cfg.border} ${cfg.bg} mb-4`}>
      <Icon size={16} className={`${cfg.iconColor} flex-shrink-0 mt-0.5`} />
      <div className="flex-1 min-w-0">
        {block.title && (
          <p className={`text-sm font-semibold ${cfg.titleColor} mb-0.5`}>{block.title}</p>
        )}
        <p className={`text-sm ${cfg.textColor} leading-relaxed`}>
          {renderMarkdown(block.content)}
        </p>
      </div>
    </div>
  );
}
