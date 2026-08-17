import { Users, Briefcase, Clock, FileText, CheckCircle, AlertCircle, Play, Pause, ChevronRight, BarChart3, LineChart as LineChartIcon, Activity, Plus } from 'lucide-react';

export function AIWorkforceView() {
  return (
    <div className="flex-1 p-6 md:p-10 max-w-[1600px] mx-auto w-full pb-32">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-6 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">AI Workforce</h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">Manage and monitor your deployed AI agents.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-5 py-2.5 rounded-[14px] font-semibold text-sm transition-colors shadow-sm">
            <Plus size={18} />
            Hire New Agent
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
              <Activity size={20} className="text-primary" />
            </div>
          </div>
          <div>
            <p className="font-body text-[14px] font-semibold text-text-muted mb-1">Active Agents</p>
            <div className="flex items-end gap-3">
              <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">4</h4>
              <span className="font-body text-[13px] font-bold text-success mb-2">/ 6 available</span>
            </div>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-full bg-success-light flex items-center justify-center">
              <CheckCircle size={20} className="text-success" />
            </div>
          </div>
          <div>
            <p className="font-body text-[14px] font-semibold text-text-muted mb-1">Tasks Completed (Today)</p>
            <div className="flex items-end gap-3">
              <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">127</h4>
              <span className="font-body text-[13px] font-bold text-success mb-2">+24%</span>
            </div>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-full bg-warning-light flex items-center justify-center">
              <AlertCircle size={20} className="text-warning" />
            </div>
          </div>
          <div>
            <p className="font-body text-[14px] font-semibold text-text-muted mb-1">Needs Attention</p>
            <div className="flex items-end gap-3">
              <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">2</h4>
              <span className="font-body text-[13px] font-bold text-text-muted mb-2">Tasks</span>
            </div>
          </div>
        </div>
      </div>

      <h3 className="font-body text-[20px] font-extrabold text-text-main mb-6 tracking-tight">Active Agents</h3>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Agent Card 1 */}
        <div className="bg-surface border border-border rounded-[24px] p-6 card-shadow card-shadow-hover transition-all flex flex-col">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-[16px] bg-primary-light flex items-center justify-center">
                 <Briefcase size={26} className="text-primary" />
              </div>
              <div>
                <h4 className="font-body text-[18px] font-extrabold text-text-main">Sales Agent</h4>
                <p className="font-body text-[14px] text-text-muted font-medium mt-0.5">Customer outreach & follow-ups</p>
              </div>
            </div>
            <StatusPill status="Working" type="info" />
          </div>

          <div className="flex-1 space-y-4 mb-6">
            <div className="bg-surface-secondary rounded-[16px] p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[13px] font-bold text-text-main">Current Task</span>
                <span className="text-[12px] font-semibold text-text-muted">75% complete</span>
              </div>
              <p className="text-[14px] text-text-muted font-medium mb-3">Following up with 8 abandoned carts from yesterday.</p>
              <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-border mt-auto">
             <button className="flex-1 py-2.5 bg-surface border border-border rounded-[12px] text-text-main font-semibold text-sm hover:bg-surface-secondary transition-colors">View Logs</button>
             <button className="w-10 h-10 rounded-[12px] border border-border flex items-center justify-center text-text-muted hover:text-text-main hover:bg-surface-secondary transition-colors">
               <Pause size={18} />
             </button>
          </div>
        </div>

        {/* Agent Card 2 */}
        <div className="bg-surface border border-border rounded-[24px] p-6 card-shadow card-shadow-hover transition-all flex flex-col border-warning/30">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-[16px] bg-secondary-light flex items-center justify-center">
                 <LineChartIcon size={26} className="text-secondary" />
              </div>
              <div>
                <h4 className="font-body text-[18px] font-extrabold text-text-main">Marketing Agent</h4>
                <p className="font-body text-[14px] text-text-muted font-medium mt-0.5">Campaigns & ad optimization</p>
              </div>
            </div>
            <StatusPill status="Needs Approval" type="warning" />
          </div>

          <div className="flex-1 space-y-4 mb-6">
            <div className="bg-warning-light border border-warning/20 rounded-[16px] p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[13px] font-bold text-warning-dark">Action Required</span>
              </div>
              <p className="text-[14px] text-warning-dark font-medium mb-3">Proposed new email campaign for "Summer Collection" needs review before sending.</p>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white text-text-main font-semibold text-sm rounded-[10px] shadow-sm hover:bg-gray-50 transition-colors">Review Draft</button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-border mt-auto">
             <button className="flex-1 py-2.5 bg-surface border border-border rounded-[12px] text-text-main font-semibold text-sm hover:bg-surface-secondary transition-colors">View Logs</button>
             <button className="w-10 h-10 rounded-[12px] border border-border flex items-center justify-center text-text-muted hover:text-text-main hover:bg-surface-secondary transition-colors">
               <Pause size={18} />
             </button>
          </div>
        </div>

        {/* Agent Card 3 */}
        <div className="bg-surface border border-border rounded-[24px] p-6 card-shadow card-shadow-hover transition-all flex flex-col">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-[16px] bg-success-light flex items-center justify-center">
                 <Users size={26} className="text-success" />
              </div>
              <div>
                <h4 className="font-body text-[18px] font-extrabold text-text-main">Customer Success</h4>
                <p className="font-body text-[14px] text-text-muted font-medium mt-0.5">Support & onboarding</p>
              </div>
            </div>
            <StatusPill status="Idle" type="secondary" />
          </div>

          <div className="flex-1 space-y-4 mb-6">
            <div className="bg-surface-secondary rounded-[16px] p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[13px] font-bold text-text-main">Current Status</span>
              </div>
              <p className="text-[14px] text-text-muted font-medium">All customer inquiries answered. Monitoring for new messages.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-border mt-auto">
             <button className="flex-1 py-2.5 bg-surface border border-border rounded-[12px] text-text-main font-semibold text-sm hover:bg-surface-secondary transition-colors">View Logs</button>
             <button className="w-10 h-10 rounded-[12px] bg-surface-secondary border border-border flex items-center justify-center text-text-main hover:bg-border transition-colors">
               <Play size={18} />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusPill({ status, type }: { status: string, type: 'info' | 'secondary' | 'success' | 'warning' | 'critical' }) {
  const styles = {
    info: 'bg-primary-light text-primary border-primary/20',
    secondary: 'bg-secondary-light text-secondary border-secondary/20',
    success: 'bg-success-light text-success border-success/20',
    warning: 'bg-warning-light text-warning border-warning/20 text-yellow-700',
    critical: 'bg-critical-light text-critical border-critical/20'
  };
  
  const dotColor = {
    info: 'bg-primary',
    secondary: 'bg-secondary',
    success: 'bg-success',
    warning: 'bg-yellow-500',
    critical: 'bg-critical'
  };

  return (
    <div className={`px-3 py-1.5 rounded-full border ${styles[type]} flex items-center gap-2 whitespace-nowrap`}>
       <span className={`w-1.5 h-1.5 rounded-full ${dotColor[type]} ${type === 'info' ? 'animate-pulse' : ''}`}></span>
       <span className="font-body text-[12px] font-bold">{status}</span>
    </div>
  );
}
