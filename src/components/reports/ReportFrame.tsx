import type { ReactNode } from 'react';

interface ReportFrameProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function ReportFrame({ title, subtitle, children, className = '' }: ReportFrameProps) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 overflow-hidden ${className}`}>
      <div className="px-5 pt-4 pb-2">
        <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      <div className="px-4 pb-4">
        {children}
      </div>
    </div>
  );
}
