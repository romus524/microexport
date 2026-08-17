import { LineChart, Check, X, ArrowRight, Lightbulb } from 'lucide-react';
import { useAppContext } from '../store/AppContext';

export function OpportunitiesView() {
  const { state, dispatch } = useAppContext();
  const { opportunities } = state;

  return (
    <div className="flex-1 p-6 md:p-10 max-w-[1600px] mx-auto w-full pb-32">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-6 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">Opportunities</h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">AI-discovered growth vectors and optimizations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {opportunities.map(opp => (
          <div key={opp.id} className="bg-surface border border-border rounded-[24px] p-6 card-shadow flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center text-primary">
                  <Lightbulb size={16} />
                </div>
                <span className="text-[13px] font-bold text-text-muted uppercase tracking-wider">{opp.category}</span>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                opp.status === 'New' ? 'bg-primary-light text-primary' : 
                opp.status === 'Approved' ? 'bg-success-light text-success' : 
                'bg-surface-secondary text-text-muted'
              }`}>
                {opp.status}
              </span>
            </div>

            <h3 className="font-body text-[18px] font-extrabold text-text-main mb-2 leading-tight">{opp.title}</h3>
            <p className="text-[14px] text-text-muted font-medium mb-6 line-clamp-3">{opp.description}</p>

            <div className="mt-auto space-y-4">
              <div className="flex items-center justify-between border-t border-border pt-4">
                <span className="text-[13px] font-medium text-text-muted">Impact</span>
                <span className="text-[13px] font-bold text-text-main">{opp.impact}</span>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-4">
                <span className="text-[13px] font-medium text-text-muted">Agent</span>
                <span className="text-[13px] font-bold text-primary">{opp.agent}</span>
              </div>
              
              {opp.status === 'New' && (
                <div className="flex gap-2 pt-4">
                  <button 
                    onClick={() => dispatch({ type: 'UPDATE_OPPORTUNITY_STATUS', payload: { id: opp.id, status: 'Approved' } })}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-primary text-white rounded-[12px] font-bold text-[13px] hover:bg-blue-700 transition-colors"
                  >
                    <Check size={16} /> Approve
                  </button>
                  <button 
                    onClick={() => dispatch({ type: 'UPDATE_OPPORTUNITY_STATUS', payload: { id: opp.id, status: 'Dismissed' } })}
                    className="flex items-center justify-center p-2.5 bg-surface-secondary text-text-muted rounded-[12px] hover:text-text-main transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
              
              {opp.status === 'Approved' && (
                <button 
                  onClick={() => alert(`Delegated to ${opp.agent} successfully.`)}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-surface-secondary text-text-main border border-border rounded-[12px] font-bold text-[13px] hover:bg-surface-bg transition-colors mt-4">
                  Delegate to {opp.agent} <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}