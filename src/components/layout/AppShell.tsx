import type { ReactNode } from 'react';
import { Bug, LayoutList, Users, ChevronRight, Home, Inbox, Activity, BarChart2, Settings, List } from 'lucide-react';

const NAV_LISTS = [
  { name: 'Bug Submissions', icon: Bug, count: 28 },
  { name: 'Product Areas', icon: LayoutList, count: 5 },
  { name: 'IT Support Tasks', icon: Users, count: 12 },
];

const NAV_BOTTOM = [
  { name: 'Home', icon: Home },
  { name: 'Inbox', icon: Inbox, badge: 14 },
  { name: 'Activities', icon: Activity },
  { name: 'Reports', icon: BarChart2 },
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-slate-900 flex flex-col text-slate-200 overflow-y-auto">
        {/* Workspace header */}
        <div className="px-4 py-4 border-b border-slate-700/60">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-500 rounded-md flex items-center justify-center text-white text-xs font-bold">W</div>
            <div>
              <p className="text-sm font-semibold text-white">Workiom</p>
              <p className="text-[10px] text-slate-400">Pro workspace</p>
            </div>
          </div>
        </div>

        {/* Global nav */}
        <div className="px-2 py-3 border-b border-slate-700/60">
          {NAV_BOTTOM.map(item => (
            <button key={item.name} className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 text-xs transition-colors">
              <item.icon size={14} />
              <span>{item.name}</span>
              {item.badge && <span className="ml-auto bg-indigo-500 text-white text-[10px] rounded-full px-1.5 py-0.5 font-medium">{item.badge}</span>}
            </button>
          ))}
        </div>

        {/* App section */}
        <div className="flex-1 px-2 py-3">
          {/* App header */}
          <div className="flex items-center gap-2 px-2 mb-2">
            <div className="w-5 h-5 bg-red-500/90 rounded flex items-center justify-center flex-shrink-0">
              <Bug size={11} className="text-white" />
            </div>
            <span className="text-xs font-semibold text-white truncate">Issue Collector</span>
          </div>

          {/* Homepage — active */}
          <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md bg-indigo-600/30 text-indigo-300 text-xs font-medium mb-0.5">
            <Home size={13} />
            <span>Homepage</span>
          </button>

          {/* Lists */}
          <div className="mt-1">
            <p className="px-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Lists</p>
            {NAV_LISTS.map(item => (
              <button key={item.name} className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 text-xs transition-colors group">
                <item.icon size={13} />
                <span className="flex-1 text-left truncate">{item.name}</span>
                <span className="text-[10px] text-slate-600 group-hover:text-slate-400">{item.count}</span>
                <ChevronRight size={10} className="text-slate-600 group-hover:text-slate-400 opacity-0 group-hover:opacity-100" />
              </button>
            ))}
          </div>

          {/* Settings */}
          <div className="mt-4 px-2">
            <button className="w-full flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 transition-colors py-1">
              <List size={13} />
              <span>+ New List</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-slate-700/60">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">ME</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white truncate">Malik Emre</p>
              <p className="text-[10px] text-slate-400">Admin</p>
            </div>
            <Settings size={13} className="text-slate-500 hover:text-slate-300 cursor-pointer" />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
