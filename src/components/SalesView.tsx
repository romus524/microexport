import { DollarSign, ArrowUpRight, TrendingUp, CreditCard, PieChart, Plus, MoreHorizontal } from 'lucide-react';
import { useAppContext } from '../store/AppContext';
import React, { useState } from 'react';

const STAGES = ['New Lead', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'] as const;

export function SalesView() {
  const { state, dispatch } = useAppContext();
  const { deals } = state;
  const [showAddModal, setShowAddModal] = useState(false);

  const wonDeals = deals.filter(d => d.stage === 'Won');
  const revenue = wonDeals.reduce((acc, curr) => acc + curr.value, 0);
  const pipelineValue = deals.filter(d => d.stage !== 'Won' && d.stage !== 'Lost').reduce((acc, curr) => acc + curr.value, 0);
  const avgDealSize = wonDeals.length ? revenue / wonDeals.length : 0;
  const winRate = deals.length ? (wonDeals.length / deals.length) * 100 : 0;

  const handleDragStart = (e: React.DragEvent, dealId: string) => {
    e.dataTransfer.setData('dealId', dealId);
  };

  const handleDrop = (e: React.DragEvent, targetStage: string) => {
    e.preventDefault();
    const dealId = e.dataTransfer.getData('dealId');
    if (dealId) {
      dispatch({ type: 'UPDATE_DEAL_STAGE', payload: { id: dealId, stage: targetStage as any } });
    }
  };

  return (
    <div className="flex-1 p-6 md:p-10 max-w-[1600px] mx-auto w-full pb-32 h-full overflow-y-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-6 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">Sales Pipeline</h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">Manage leads and track revenue opportunities.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-5 py-2.5 rounded-[14px] font-semibold text-sm transition-colors shadow-sm"
          >
            <Plus size={18} />
            New Deal
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard title="Total Revenue (Won)" value={`${revenue.toLocaleString()}`} trend="+14.8%" trendColor="text-success" icon={<DollarSign size={20} className="text-primary" />} bg="bg-primary-light" />
        <MetricCard title="Pipeline Value" value={`${pipelineValue.toLocaleString()}`} trend="+8.2%" trendColor="text-success" icon={<TrendingUp size={20} className="text-success" />} bg="bg-success-light" />
        <MetricCard title="Avg Deal Size" value={`${Math.round(avgDealSize).toLocaleString()}`} trend="-1.4%" trendColor="text-critical" icon={<CreditCard size={20} className="text-warning" />} bg="bg-warning-light" />
        <MetricCard title="Win Rate" value={`${winRate.toFixed(1)}%`} trend="+4.1%" trendColor="text-success" icon={<PieChart size={20} className="text-secondary" />} bg="bg-secondary-light" />
      </div>

      <div className="flex overflow-x-auto gap-4 pb-4 min-h-[500px]">
        {STAGES.map(stage => {
          const stageDeals = deals.filter(d => d.stage === stage);
          const stageValue = stageDeals.reduce((acc, curr) => acc + curr.value, 0);

          return (
            <div 
              key={stage} 
              className="flex-shrink-0 w-72 bg-surface-secondary/50 rounded-[20px] p-4 border border-border flex flex-col"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, stage)}
            >
              <div className="flex justify-between items-center mb-4 px-2">
                <h3 className="font-bold text-[14px] text-text-main">{stage} <span className="text-text-muted ml-1">({stageDeals.length})</span></h3>
                <span className="font-bold text-[12px] text-text-muted">${stageValue.toLocaleString()}</span>
              </div>
              
              <div className="flex-1 flex flex-col gap-3">
                {stageDeals.map(deal => {
                  const customer = state.customers.find(c => c.id === deal.customerId);
                  return (
                    <div 
                      key={deal.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, deal.id)}
                      className="bg-surface border border-border rounded-[16px] p-4 card-shadow cursor-grab active:cursor-grabbing hover:border-primary/30 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          deal.priority === 'High' ? 'bg-critical-light text-critical' :
                          deal.priority === 'Medium' ? 'bg-warning-light text-warning-dark' : 'bg-surface-secondary text-text-muted'
                        }`}>
                          {deal.priority}
                        </span>
                        <MoreHorizontal size={16} className="text-text-muted" />
                      </div>
                      <h4 className="font-bold text-text-main text-[14px] mb-1">{deal.title}</h4>
                      <p className="text-text-muted text-[12px] font-medium mb-3">{customer?.name || 'Unknown'}</p>
                      <div className="flex justify-between items-center mt-2 border-t border-border pt-2">
                        <span className="font-extrabold text-[14px] text-text-main">${deal.value.toLocaleString()}</span>
                      </div>
                    </div>
                  );
                })}
                {stageDeals.length === 0 && (
                  <div className="border-2 border-dashed border-border rounded-[16px] p-4 flex items-center justify-center text-text-muted text-[13px] font-medium h-24">
                    Drop deals here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {showAddModal && <AddDealModal onClose={() => setShowAddModal(false)} customers={state.customers} dispatch={dispatch} />}
    </div>
  );
}

function AddDealModal({ onClose, customers, dispatch }: any) {
  const [formData, setFormData] = useState({
    title: '', customerId: customers[0]?.id || '', value: '', stage: 'New Lead', priority: 'Medium'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({
      type: 'ADD_DEAL',
      payload: {
        id: `d-${Date.now()}`,
        title: formData.title,
        customerId: formData.customerId,
        value: Number(formData.value) || 0,
        stage: formData.stage,
        priority: formData.priority,
        notes: '',
        createdAt: new Date().toISOString()
      }
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface w-full max-w-lg rounded-[24px] border border-border shadow-2xl p-6">
        <h3 className="font-body text-[20px] font-extrabold text-text-main mb-4">New Deal</h3>
        <form id="add-deal-form" onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[13px] font-bold text-text-muted mb-1.5">Deal Title</label>
            <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" />
          </div>
          <div>
            <label className="block text-[13px] font-bold text-text-muted mb-1.5">Customer</label>
            <select required value={formData.customerId} onChange={e => setFormData({...formData, customerId: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]">
              {customers.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-bold text-text-muted mb-1.5">Value ($)</label>
              <input required type="number" value={formData.value} onChange={e => setFormData({...formData, value: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" />
            </div>
            <div>
              <label className="block text-[13px] font-bold text-text-muted mb-1.5">Priority</label>
              <select value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>
        </form>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2.5 border border-border rounded-[12px] font-bold text-sm text-text-main hover:bg-surface-secondary transition-colors">Cancel</button>
          <button type="submit" form="add-deal-form" className="px-5 py-2.5 bg-primary text-white rounded-[12px] font-bold text-sm hover:bg-blue-700 transition-colors">Save Deal</button>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, trend, icon, trendColor, bg }: any) {
  return (
    <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow flex flex-col gap-4">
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
