import React, { ReactNode } from 'react';
import { TrendingUp, Users, BrainCircuit, Activity, ChevronRight, BarChart3, LineChart as LineChartIcon, CornerUpRight, Sparkles, Megaphone } from 'lucide-react';
import { useAppContext } from '../store/AppContext';

export function DashboardView() {
  const { state, dispatch } = useAppContext();
  const { transactions, customers, opportunities, agentActions } = state;

  const revenue = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const profit = revenue - expenses;
  
  return (
    <div className="flex-1 p-6 md:p-10 max-w-[1600px] mx-auto w-full pb-32">
      
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-6 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">Good morning, Alex <span className="inline-block animate-bounce" style={{animationDuration: '2s', animationIterationCount: 1}}>👋</span></h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">Here's what your AI workforce discovered for your business today.</p>
        </div>
        <div className="flex items-center gap-3 bg-surface px-4 py-2.5 rounded-[16px] border border-border card-shadow hidden md:flex">
           <div className="flex flex-col items-end">
              <span className="text-[12px] font-semibold text-text-muted uppercase tracking-wider">Business Health</span>
              <div className="flex items-center gap-2">
                 <span className="text-lg font-extrabold text-text-main">92<span className="text-sm font-semibold text-text-muted">/100</span></span>
                 <span className="text-sm font-semibold text-success">Healthy</span>
              </div>
           </div>
           <div className="w-10 h-10 rounded-full bg-success-light flex items-center justify-center">
              <Activity size={20} className="text-success" />
           </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <MetricCard title="Revenue" value={`${revenue.toLocaleString()}`} trend="+14.8%" icon={<BarChart3 size={20} className="text-primary" />} trendColor="text-success" bg="bg-primary-light" />
        <MetricCard title="Profit" value={`${profit.toLocaleString()}`} trend="+9.4%" icon={<LineChartIcon size={20} className="text-secondary" />} trendColor="text-success" bg="bg-secondary-light" />
        <MetricCard title="Customers" value={customers.length.toString()} trend="+18.2%" icon={<Users size={20} className="text-success" />} trendColor="text-success" bg="bg-success-light" />
        <MetricCard title="AI Actions" value={agentActions.length.toString()} trend="+31%" icon={<BrainCircuit size={20} className="text-primary" />} trendColor="text-primary" bg="bg-primary-light" />
      </div>

      <div className="grid grid-cols-12 gap-8 mb-10">
        
        {/* AI Workforce */}
        <div className="col-span-12 xl:col-span-8 flex flex-col gap-6">
          <div className="flex items-end justify-between">
            <div>
              <h3 className="font-body text-[24px] font-extrabold text-text-main tracking-tight">AI Workforce Logs</h3>
              <p className="font-body text-[15px] font-medium text-text-muted mt-1">Recent actions by your agents.</p>
            </div>
            <button className="text-primary font-semibold text-sm flex items-center gap-1 hover:text-blue-700 transition-colors">
              View All <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid gap-4">
            {agentActions.map(action => (
              <div key={action.id} className="bg-surface border border-border rounded-[20px] p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center card-shadow card-shadow-hover transition-all">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                    <BrainCircuit size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-body text-[16px] font-bold text-text-main">{action.agent}: {action.action}</h4>
                    <p className="font-body text-[14px] text-text-muted font-medium mt-0.5">{action.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto flex-wrap sm:flex-nowrap">
                  <StatusPill status={action.status} type={action.status === 'COMPLETED' ? 'success' : action.status === 'WORKING' ? 'info' : 'secondary'} />
                  {action.status === 'REQUIRES_APPROVAL' && (
                    <div className="flex gap-2 ml-auto sm:ml-0">
                      <button 
                        onClick={() => dispatch({ type: 'UPDATE_AGENT_ACTION_STATUS', payload: { id: action.id, status: 'COMPLETED' } })}
                        className="px-4 py-2 bg-primary text-white font-semibold text-sm rounded-[10px] hover:bg-blue-700 transition-colors shadow-sm"
                      >
                        Approve
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Business Health Card */}
        <div className="col-span-12 xl:col-span-4">
           <div className="bg-surface border border-border rounded-[24px] p-8 card-shadow h-full flex flex-col">
              <h3 className="font-body text-[20px] font-extrabold text-text-main mb-8 text-center">Business Health</h3>
              
              <div className="flex-1 flex flex-col items-center justify-center mb-8 relative">
                {/* Simulated circular progress */}
                <div className="relative w-48 h-48 flex items-center justify-center">
                   <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                     <circle cx="50" cy="50" r="45" fill="none" stroke="#F1F5F9" strokeWidth="8" />
                     <circle cx="50" cy="50" r="45" fill="none" stroke="url(#blue-indigo)" strokeWidth="8" strokeDasharray="283" strokeDashoffset="22" strokeLinecap="round" className="transition-all duration-1000 ease-out" />
                     <defs>
                       <linearGradient id="blue-indigo" x1="0%" y1="0%" x2="100%" y2="100%">
                         <stop offset="0%" stopColor="#2563EB" />
                         <stop offset="100%" stopColor="#6366F1" />
                       </linearGradient>
                     </defs>
                   </svg>
                   <div className="absolute flex flex-col items-center justify-center">
                     <span className="font-body text-[48px] font-extrabold text-text-main leading-none">92</span>
                     <span className="font-body text-[14px] font-bold text-success mt-1">Healthy</span>
                   </div>
                </div>
              </div>

              <div className="space-y-4 w-full">
                <HealthBar label="Sales" value={95} color="bg-primary" />
                <HealthBar label="Marketing" value={88} color="bg-secondary" />
                <HealthBar label="Finance" value={98} color="bg-success" />
                <HealthBar label="Operations" value={91} color="bg-text-muted" />
              </div>
           </div>
        </div>
      </div>

      {/* Growth Opportunities */}
      <div className="flex flex-col gap-6 mb-24">
        <div className="flex items-end justify-between">
          <div>
            <h3 className="font-body text-[24px] font-extrabold text-text-main tracking-tight">Growth Opportunities</h3>
            <p className="font-body text-[15px] font-medium text-text-muted mt-1">MicroExport AI found opportunities worth your attention.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {opportunities.slice(0, 3).map(opp => (
            <OpportunityCard 
              key={opp.id}
              title={opp.title} 
              desc={opp.description}
              badge={opp.impact}
              badgeType={opp.confidence === 'High' ? 'primary' : 'secondary'}
              action="Review"
            />
          ))}
        </div>
      </div>

    </div>
  );
}

// Subcomponents

function MetricCard({ title, value, trend, icon, trendColor, bg }: any) {
  return (
    <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow card-shadow-hover transition-all flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <div className={`w-10 h-10 rounded-full ${bg} flex items-center justify-center`}>
          {icon}
        </div>
      </div>
      <div>
        <p className="font-body text-[14px] font-semibold text-text-muted mb-1">{title}</p>
        <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">{value}</h4>
      </div>
    </div>
  );
}

function StatusPill({ status, type }: { status: string, type: 'info' | 'secondary' | 'success' | 'warning' | 'critical' }) {
  const styles = {
    info: 'bg-primary-light text-primary border-primary/20',
    secondary: 'bg-secondary-light text-secondary border-secondary/20',
    success: 'bg-success-light text-success border-success/20',
    warning: 'bg-warning-light text-warning border-warning/20',
    critical: 'bg-critical-light text-critical border-critical/20'
  };
  
  const dotColor = {
    info: 'bg-primary',
    secondary: 'bg-secondary',
    success: 'bg-success',
    warning: 'bg-warning',
    critical: 'bg-critical'
  };

  return (
    <div className={`px-3 py-1.5 rounded-full border ${styles[type]} flex items-center gap-2 whitespace-nowrap`}>
       <span className={`w-1.5 h-1.5 rounded-full ${dotColor[type]} animate-pulse`}></span>
       <span className="font-body text-[12px] font-bold">{status.replace('_', ' ')}</span>
    </div>
  );
}

function HealthBar({ label, value, color }: any) {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-body text-[13px] font-bold text-text-muted">{label}</span>
        <span className="font-body text-[13px] font-extrabold text-text-main">{value}%</span>
      </div>
      <div className="h-2 w-full bg-surface-secondary rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`} style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
}

function OpportunityCard({ title, desc, badge, badgeType, action }: any) {
  const badgeStyles = {
    primary: 'text-primary bg-primary-light',
    secondary: 'text-secondary bg-secondary-light',
    success: 'text-success bg-success-light'
  };

  return (
    <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow card-shadow-hover transition-all flex flex-col h-full group cursor-pointer">
      <div className="flex justify-start mb-4">
        <span className={`font-body text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${badgeStyles[badgeType as keyof typeof badgeStyles]}`}>
          {badge}
        </span>
      </div>
      <h4 className="font-body text-[18px] font-extrabold text-text-main mb-2 leading-tight group-hover:text-primary transition-colors">{title}</h4>
      <p className="font-body text-[14px] text-text-muted font-medium mb-6 flex-1 leading-relaxed">{desc}</p>
      
      <div className="flex items-center gap-1.5 text-text-main font-bold text-[14px] group-hover:text-primary transition-colors mt-auto">
        [{action}]
      </div>
    </div>
  );
}
