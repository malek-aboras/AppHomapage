import type { HeadingBlock as HeadingBlockType } from '../../types/blocks';

export function HeadingBlock({ block }: { block: HeadingBlockType }) {
  const { level, content, subtitle } = block;

  return (
    <div className="mb-4">
      {level === 1 && (
        <div className="flex items-start gap-3">
          <div className="mt-1 w-1 h-8 bg-indigo-500 rounded-full flex-shrink-0" />
          <div>
            <h1 className="text-3xl font-bold text-slate-900 leading-tight">{content}</h1>
            {subtitle && <p className="mt-1.5 text-base text-slate-500 leading-relaxed">{subtitle}</p>}
          </div>
        </div>
      )}
      {level === 2 && (
        <div>
          <h2 className="text-xl font-semibold text-slate-800">{content}</h2>
          {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        </div>
      )}
      {level === 3 && (
        <div>
          <h3 className="text-base font-semibold text-slate-700">{content}</h3>
          {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
        </div>
      )}
    </div>
  );
}
