import { Brain, Activity, Globe, Megaphone, Handshake, Landmark, Settings2, Filter, ArrowRight } from 'lucide-react';

export function AgentsView() {
  return (
    <div className="flex-1 p-6 md:p-8 lg:p-12 max-w-[1600px] mx-auto w-full relative z-10 pb-20">
      <div className="flex flex-col gap-10">
        
        <section className="bg-surface-container border border-outline-variant rounded-xl p-6 relative overflow-hidden mt-4 sm:mt-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-6 gap-4">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-on-surface font-semibold tracking-tight mb-2">Workforce Orchestration</h2>
              <p className="font-body text-base text-on-surface-variant">Live topology of AI agents and cross-functional task routing.</p>
            </div>
            <div className="font-mono text-xs text-primary flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded border border-primary/20 whitespace-nowrap w-max">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              SYS_STATE // OPTIMAL
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-8 relative">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent translate-y-12 hidden md:block"></div>
            <div className="absolute top-1/2 left-1/4 right-1/4 h-16 border-l border-r border-t border-primary/20 rounded-t-xl -translate-y-4 hidden md:block"></div>
            
            <div className="bg-card-bg border border-primary shadow-[0_0_30px_rgba(0,102,255,0.15)] rounded-xl p-6 w-full max-w-sm relative z-10 flex flex-col items-center text-center mx-auto mt-4 md:mt-0">
              <div className="absolute -top-3 px-3 py-0.5 bg-primary text-[#001849] font-body text-[10px] tracking-widest uppercase font-bold rounded">Supervisor</div>
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-4 border border-primary/50 shadow-[inset_0_0_10px_rgba(0,102,255,0.5)]">
                <Brain size={28} />
              </div>
              <h3 className="font-display text-xl text-on-surface font-semibold mb-1">Strategy Agent</h3>
              <p className="font-body text-sm text-on-surface-variant mb-4">Coordinating 7 sub-agents across 12 active multi-step workflows.</p>
              <div className="w-full bg-[#0D111A] rounded p-3 flex justify-between items-center border border-outline-variant/50">
                <span className="font-mono text-xs text-on-surface-variant">THROUGHPUT</span>
                <span className="font-mono text-sm text-secondary-fixed">842 tk/s</span>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 xl:col-span-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <AgentCard 
              title="Business Analyst" id="BA-104 // L3" icon={Activity}
              state="Idle" tasks={['Data anomaly detection', 'Performance report generation']}
              statusText="Awaiting Assignment..." progress={0}
              stat1Label="REPORTS (7D)" stat1Value="14"
              stat2Label="DATA PROCESSED" stat2Value="1.2 TB"
            />

            <AgentCard 
              title="Market Research" id="MR-202 // L4" icon={Globe}
              state="Working" active={true} tasks={['Competitor analysis monitoring', 'Sentiment scraping & modeling']}
              statusText="Scraping Q3 Earnings..." progress={42}
              stat1Label="SOURCES TRACKED" stat1Value="1,840"
              stat2Label="INSIGHTS GEN." stat2Value="87" stat2Active
            />

            <AgentCard 
              title="Marketing" id="MK-011 // L3" icon={Megaphone}
              state="Idle" tasks={['Ad copy generation (A/B)', 'Campaign ROAS optimization']}
              statusText="Awaiting Assignment..." progress={0}
              stat1Label="CAMPAIGNS (7D)" stat1Value="6"
              stat2Label="AVG CTR LIFT" stat2Value="+12.4%"
            />

            <AgentCard 
              title="Sales" id="SL-442 // L2" icon={Handshake}
              state="Approval" variant="warning" tasks={['Lead qualification scoring', 'Outreach email drafting']}
              statusText="Drafting Enterprise..." progress={90}
              stat1Label="LEADS SCORED" stat1Value="450"
              stat2Label="REVENUE GEN." stat2Value="$1.2M" stat2Active
            />

            <AgentCard 
              title="Finance" id="FN-092 // L4" icon={Landmark}
              state="Working" active={true} tasks={['Expense anomaly detection', 'Cash flow forecasting']}
              statusText="Reconciling Q2 Ledgers" progress={68}
              stat1Label="ACTIONS (7D)" stat1Value="42"
              stat2Label="CAPITAL SAVED" stat2Value="$400" stat2Active
            />

            <AgentCard 
              title="Operations" id="OP-991 // L3" icon={Settings2}
              state="Idle" tasks={['Supply chain routing', 'Inventory level prediction']}
              statusText="Awaiting Assignment..." progress={0}
              stat1Label="ROUTINGS (7D)" stat1Value="1,024"
              stat2Label="EFFICIENCY LIFT" stat2Value="+8.2%"
            />

          </div>

          <div className="col-span-12 xl:col-span-3 bg-surface-container-low border border-outline-variant rounded-xl flex flex-col h-full min-h-[600px] overflow-hidden">
            <div className="p-4 border-b border-outline-variant/50 flex justify-between items-center bg-card-bg">
              <h3 className="font-mono text-sm text-on-surface">SYS_LOG // CROSS-AGENT</h3>
              <Filter size={16} className="text-on-surface-variant cursor-pointer hover:text-primary transition-colors" />
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1 no-scrollbar">
              
              <LogEntry time="10:42:01" title="Dataset Hand-off Complete" desc="Market Research agent transferred 5GB of scraped competitor pricing to Business Analyst for anomaly processing." tags={['MR-202', 'BA-104']} />
              <LogEntry time="10:28:44" title="Discrepancy Flagged" desc="Finance agent detected $400 variance in AWS spend. Initiating routine audit protocol." tags={['FN-092']} highlight />
              <LogEntry time="09:15:00" title="Strategy Sync: Resource Allocation" desc="Supervisory agent paused Sales agent (SL-442) pending human approval on Enterprise discounting rules. Compute diverted to Finance." tags={['STRAT-1', 'SL-442', 'FN-092']} />
              <LogEntry time="08:00:12" title="Morning Initialization" desc="All standard workforce agents booted and connected to primary LLM routing cluster. Latency nominal (45ms)." tags={[]} />
              
            </div>
            <div className="p-3 border-t border-outline-variant/50 bg-card-bg">
              <button className="w-full py-2 text-on-surface-variant hover:text-primary font-mono text-xs border border-outline-variant rounded hover:border-primary transition-colors cursor-pointer">LOAD OLDER LOGS</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// Subcomponents for AgentsView
function AgentCard({ 
  title, id, icon: Icon, state, active, variant = 'default', tasks, statusText, progress, stat1Label, stat1Value, stat2Label, stat2Value, stat2Active 
}: any) {
  
  const isWorking = active || state === 'Working';
  const isWarning = variant === 'warning';
  
  let borderColor = 'border-outline-variant hover:border-primary';
  let iconBg = 'bg-surface-variant text-on-surface group-hover:text-primary';
  let badgeClasses = 'bg-surface-bright border-outline-variant text-on-surface-variant';
  let progressColor = 'bg-outline-variant';
  let progressBg = 'bg-surface-variant';
  
  if (isWorking) {
    borderColor = 'border-primary/50 hover:border-primary shadow-[0_0_15px_rgba(0,102,255,0.05)]';
    iconBg = 'bg-primary/20 text-primary border border-primary/30';
    badgeClasses = 'bg-primary/10 border-primary/30 text-primary';
    progressColor = 'bg-primary shadow-[0_0_10px_rgba(0,102,255,0.8)]';
  } else if (isWarning) {
    borderColor = 'border-brand-violet/30 hover:border-brand-violet';
    iconBg = 'bg-brand-violet/10 text-brand-violet border border-brand-violet/20';
    badgeClasses = 'bg-brand-violet/10 border-brand-violet/30 text-brand-violet';
    progressColor = 'bg-brand-violet opacity-50';
  }

  return (
    <div className={`bg-card-bg border rounded-xl p-6 flex flex-col gap-4 relative overflow-hidden group transition-all duration-300 ${isWorking ? 'hover:-translate-y-1' : 'hover:shadow-[0_0_20px_rgba(0,102,255,0.1)] hover:-translate-y-1'} ${borderColor}`}>
      {isWorking && <div className="absolute inset-0 bg-primary/5 opacity-100"></div>}
      {!isWorking && !isWarning && <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>}
      
      <div className="flex justify-between items-start z-10">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${iconBg}`}>
            <Icon size={20} />
          </div>
          <div>
            <div className="font-display text-sm text-on-surface font-medium">{title}</div>
            <div className={`font-mono text-[10px] mt-0.5 ${isWorking ? 'text-primary' : 'text-on-surface-variant'}`}>{id}</div>
          </div>
        </div>
        <span className={`px-2 py-1 border font-body text-[10px] font-bold tracking-wider uppercase rounded flex items-center gap-1.5 ${badgeClasses}`}>
          {isWorking && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>}
          {state}
        </span>
      </div>

      <div className="z-10 mt-2 flex-1">
        <ul className="text-body text-sm text-on-surface-variant list-disc pl-4 space-y-1 marker:text-outline-variant">
          {tasks.map((task: string, i: number) => <li key={i}>{task}</li>)}
        </ul>
      </div>

      <div className="z-10 mt-auto pt-4">
        <div className="flex justify-between font-mono text-xs mb-2">
          <span className={`truncate pr-2 ${isWorking ? 'text-primary' : (isWarning ? 'text-brand-violet' : 'text-on-surface-variant')}`}>{statusText}</span>
          <span className={isWorking ? 'text-primary' : (isWarning ? 'text-brand-violet' : 'text-on-surface-variant')}>{progress > 0 ? `${progress}%` : '--'}</span>
        </div>
        <div className={`h-1 rounded-full overflow-hidden ${progressBg}`}>
          <div className={`h-full ${progressColor}`} style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 z-10 pt-4 border-t border-outline-variant/30">
        <div>
          <div className="font-mono text-[10px] text-on-surface-variant mb-1">{stat1Label}</div>
          <div className="font-display text-xl text-on-surface font-semibold">{stat1Value}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] text-on-surface-variant mb-1">{stat2Label}</div>
          <div className={`font-display text-xl font-semibold ${stat2Active ? 'text-secondary-fixed' : 'text-on-surface'}`}>{stat2Value}</div>
        </div>
      </div>
    </div>
  );
}

function LogEntry({ time, title, desc, tags, highlight }: any) {
  return (
    <div className={`flex gap-3 p-3 rounded-lg transition-colors border-l-2 group ${highlight ? 'border-primary bg-primary/5' : 'border-transparent hover:bg-surface-variant hover:border-primary'}`}>
      <div className={`font-mono text-xs pt-0.5 shrink-0 ${highlight ? 'text-primary' : 'text-on-surface-variant'}`}>{time}</div>
      <div>
        <div className={`font-body text-sm font-semibold mb-1 ${highlight ? 'text-primary' : 'text-on-surface'}`}>{title}</div>
        <div className="font-body text-xs text-on-surface-variant mb-2 leading-relaxed">{desc}</div>
        {tags.length > 0 && (
          <div className="flex gap-2 flex-wrap items-center">
            {tags.map((tag: string, i: number) => (
              <span key={i} className="flex items-center gap-1">
                <span className={`px-2 py-0.5 border font-mono text-[10px] rounded ${highlight ? 'bg-primary/20 border-primary/30 text-primary' : 'bg-[#0D111A] border-outline-variant text-on-surface-variant'}`}>{tag}</span>
                {i < tags.length - 1 && <ArrowRight size={12} className="text-outline-variant mx-0.5" />}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
