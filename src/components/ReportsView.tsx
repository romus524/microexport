import { FileText, Download, BarChart2 } from 'lucide-react';
import { useAppContext } from '../store/AppContext';

export function ReportsView() {
  const { state } = useAppContext();
  
  return (
    <div className="flex-1 p-6 md:p-10 max-w-[1600px] mx-auto w-full pb-32">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-6 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">Reports</h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">Exportable business intelligence and summaries.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ReportCard title="Financial Summary" description="Overview of revenue, expenses, and net profit for the current quarter." type="Financial" />
        <ReportCard title="Sales Pipeline" description="Detailed breakdown of all active deals and conversion probabilities." type="Sales" />
        <ReportCard title="Customer Engagement" description="Metrics on customer health, retention, and recent interactions." type="CRM" />
        <ReportCard title="AI Agent Activity" description="Log of all actions taken by your AI workforce over the last 30 days." type="Operations" />
        <ReportCard title="Marketing ROI" description="Performance analysis of recent campaigns versus ad spend." type="Marketing" />
        <ReportCard title="Business Health Score" description="Comprehensive KPI dashboard compiled by the Strategy Agent." type="Strategy" />
      </div>
    </div>
  );
}

function ReportCard({ title, description, type }: { title: string, description: string, type: string }) {
  return (
    <div className="bg-surface border border-border rounded-[24px] p-6 card-shadow flex flex-col hover:border-text-muted/20 transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-[12px] bg-primary-light flex items-center justify-center text-primary">
          <FileText size={20} />
        </div>
        <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-surface-secondary text-text-muted tracking-wider uppercase">
          {type}
        </span>
      </div>
      <h3 className="font-body text-[18px] font-extrabold text-text-main mb-2 leading-tight">{title}</h3>
      <p className="text-[14px] text-text-muted font-medium mb-6 flex-1">{description}</p>
      
      <div className="flex gap-2 border-t border-border pt-4">
        <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-surface-secondary text-text-main rounded-[10px] font-bold text-[13px] hover:bg-border transition-colors" onClick={() => alert(`Opening detailed view for ${title}...`)}>
          <BarChart2 size={16} /> View
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-primary text-white rounded-[10px] font-bold text-[13px] hover:bg-blue-700 transition-colors" onClick={() => alert(`Generating and downloading ${title} export...`)}>
          <Download size={16} /> Export
        </button>
      </div>
    </div>
  );
}