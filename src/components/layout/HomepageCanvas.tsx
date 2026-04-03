import type { ReactNode } from 'react';

export function HomepageCanvas({ children }: { children: ReactNode }) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-5xl mx-auto px-6 pb-20">
        {children}
      </div>
    </div>
  );
}
