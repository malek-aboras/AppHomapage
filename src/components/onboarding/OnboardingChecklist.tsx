import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import type { OnboardingChecklistBlock } from '../../types/blocks';

interface ChecklistItemProps {
  label: string;
  description?: string;
  checked: boolean;
  onToggle: () => void;
}

function ChecklistItem({ label, description, checked, onToggle }: ChecklistItemProps) {
  return (
    <li
      className={`flex gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all group ${
        checked ? 'bg-green-50/60' : 'bg-white hover:bg-slate-50'
      } border ${checked ? 'border-green-200' : 'border-slate-200 hover:border-indigo-200'}`}
      onClick={onToggle}
    >
      <div
        className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
          checked
            ? 'bg-green-500 border-green-500'
            : 'border-slate-300 group-hover:border-indigo-400'
        }`}
      >
        {checked && <Check size={11} className="text-white animate-check" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${checked ? 'line-through text-slate-400' : 'text-slate-700'}`}>
          {label}
        </p>
        {description && !checked && (
          <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{description}</p>
        )}
      </div>
    </li>
  );
}

export function OnboardingChecklist({ block }: { block: OnboardingChecklistBlock }) {
  const [checked, setChecked] = useState<Set<string>>(new Set(['submitted_first_bug']));
  const [collapsed, setCollapsed] = useState(false);

  const toggleItem = (key: string) => {
    setChecked(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const completedCount = block.items.filter(i => checked.has(i.completionKey)).length;
  const total = block.items.length;
  const allDone = completedCount === total;
  const progress = Math.round((completedCount / total) * 100);

  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center gap-3 px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={() => setCollapsed(!collapsed)}
      >
        {allDone ? (
          <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
            <Sparkles size={14} className="text-white" />
          </div>
        ) : (
          <div className="relative w-7 h-7 flex-shrink-0">
            <svg className="w-7 h-7 -rotate-90" viewBox="0 0 28 28">
              <circle cx="14" cy="14" r="11" fill="none" stroke="#e2e8f0" strokeWidth="2.5" />
              <circle
                cx="14" cy="14" r="11" fill="none" stroke="#6366f1" strokeWidth="2.5"
                strokeDasharray={`${2 * Math.PI * 11}`}
                strokeDashoffset={`${2 * Math.PI * 11 * (1 - progress / 100)}`}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-indigo-600">
              {completedCount}/{total}
            </span>
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-800">
            {allDone ? 'All set! You\'re ready to go.' : block.title}
          </p>
          {!allDone && (
            <p className="text-xs text-slate-400">{completedCount} of {total} completed</p>
          )}
        </div>

        {/* Progress bar */}
        {!allDone && (
          <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden flex-shrink-0">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {collapsed ? <ChevronDown size={16} className="text-slate-400 flex-shrink-0" /> : <ChevronUp size={16} className="text-slate-400 flex-shrink-0" />}
      </div>

      {/* Items */}
      {!collapsed && (
        <div className="px-4 pb-4">
          <ul className="space-y-2">
            {block.items.map(item => (
              <ChecklistItem
                key={item.id}
                label={item.label}
                description={item.description}
                checked={checked.has(item.completionKey)}
                onToggle={() => toggleItem(item.completionKey)}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
