import { useEffect, useRef, useState } from 'react';
import { LayoutList, AlertCircle, Flame, Clock, CheckCircle2, XCircle } from 'lucide-react';
import type { KpiRowBlock } from '../../types/blocks';
import { useFilteredData } from '../../hooks/useFilteredData';

const ICONS = {
  LayoutList,
  AlertCircle,
  Flame,
  Clock,
  CheckCircle2,
  XCircle,
};

const COLOR_CLASSES = {
  blue: { bg: 'bg-blue-50', icon: 'text-blue-500', value: 'text-blue-700', ring: 'ring-blue-100' },
  red: { bg: 'bg-red-50', icon: 'text-red-500', value: 'text-red-700', ring: 'ring-red-100' },
  green: { bg: 'bg-green-50', icon: 'text-green-500', value: 'text-green-700', ring: 'ring-green-100' },
  orange: { bg: 'bg-orange-50', icon: 'text-orange-500', value: 'text-orange-700', ring: 'ring-orange-100' },
  purple: { bg: 'bg-purple-50', icon: 'text-purple-500', value: 'text-purple-700', ring: 'ring-purple-100' },
  slate: { bg: 'bg-slate-50', icon: 'text-slate-500', value: 'text-slate-700', ring: 'ring-slate-100' },
};

function useCountUp(target: number, duration = 600) {
  const [count, setCount] = useState(0);
  const prevTarget = useRef<number | null>(null);

  useEffect(() => {
    if (prevTarget.current === target) return;
    prevTarget.current = target;

    const start = Date.now();
    const from = count;

    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(from + (target - from) * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [target, duration]);

  return count;
}

function KpiCard({ metric, value }: { metric: KpiRowBlock['metrics'][0]; value: number }) {
  const displayValue = useCountUp(value);
  const colors = COLOR_CLASSES[metric.color];
  const Icon = ICONS[metric.icon as keyof typeof ICONS] ?? LayoutList;

  return (
    <div className={`flex-1 min-w-0 rounded-xl border border-slate-200 ${colors.bg} px-5 py-4`}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider leading-tight pr-2">
          {metric.label}
        </p>
        <div className={`w-8 h-8 rounded-lg ring-4 ${colors.ring} ${colors.bg} flex items-center justify-center flex-shrink-0`}>
          <Icon size={15} className={colors.icon} />
        </div>
      </div>
      <p className={`text-3xl font-bold ${colors.value} animate-count-up`}>
        {displayValue}
        {metric.suffix && <span className="text-lg font-medium ml-0.5">{metric.suffix}</span>}
      </p>
    </div>
  );
}

export function KpiRow({ block }: { block: KpiRowBlock }) {
  const { derivedMetrics } = useFilteredData();

  const getValue = (key: string): number => {
    switch (key) {
      case 'total_issues': return derivedMetrics.totalIssues;
      case 'open_issues': return derivedMetrics.openIssues;
      case 'critical_count': return derivedMetrics.criticalCount;
      case 'avg_resolution_days': return derivedMetrics.avgResolutionDays;
      case 'closed_issues': return derivedMetrics.closedIssues;
      case 'areas_count': return 5;
      default: return 0;
    }
  };

  return (
    <div className="flex gap-3 mb-6 flex-wrap">
      {block.metrics.map(metric => (
        <KpiCard key={metric.id} metric={metric} value={getValue(metric.valueKey)} />
      ))}
    </div>
  );
}
