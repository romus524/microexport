import { LayoutDashboard, Users, DollarSign, Megaphone, Landmark, LineChart, Target, CheckSquare, BrainCircuit, Box, FileText, Settings } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai-workforce', label: 'AI Workforce', icon: BrainCircuit },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'sales', label: 'Sales', icon: DollarSign },
    { id: 'marketing', label: 'Marketing', icon: Megaphone },
    { id: 'finance', label: 'Finance', icon: Landmark },
    { id: 'market-intelligence', label: 'Market Intelligence', icon: Target },
    { id: 'opportunities', label: 'Opportunities', icon: LineChart },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <nav className="bg-surface h-full w-[260px] border-r border-border shadow-sm flex flex-col py-6 px-4 z-50">
      <div className="flex items-center gap-3 mb-8 px-2 flex-shrink-0">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm">
          <Box size={24} strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="font-body text-[18px] font-extrabold text-text-main tracking-tight leading-tight">MicroExport AI</h1>
          <p className="font-body text-[12px] font-medium text-text-muted">AI Business Workforce</p>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 flex-1 overflow-y-auto no-scrollbar pb-6">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as ViewState)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] font-medium transition-all duration-200 active:scale-95 text-left w-full
                ${isActive 
                  ? 'text-primary bg-primary-light font-semibold' 
                  : 'text-text-muted hover:bg-surface-secondary hover:text-text-main'
                }`}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="font-body text-[14px]">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
