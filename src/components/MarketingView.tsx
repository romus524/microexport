import { Megaphone, Plus, Search, BarChart3, Users, RefreshCw, Send, Check } from 'lucide-react';
import { useState } from 'react';
import { useAppContext } from '../store/AppContext';

export function MarketingView() {
  const { state, dispatch } = useAppContext();
  const { campaigns } = state;
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="flex-1 p-6 md:p-10 max-w-[1600px] mx-auto w-full pb-32">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-6 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">Marketing Studio</h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">Design, launch, and track AI-generated campaigns.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-5 py-2.5 rounded-[14px] font-semibold text-sm transition-colors shadow-sm"
          >
            <Plus size={18} />
            New Campaign
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow">
          <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center mb-4">
             <Megaphone size={20} className="text-primary" />
          </div>
          <p className="font-body text-[14px] font-semibold text-text-muted mb-1">Active Campaigns</p>
          <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">{campaigns.filter(c => c.status === 'Active').length}</h4>
        </div>
        
        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow">
          <div className="w-10 h-10 rounded-full bg-success-light flex items-center justify-center mb-4">
             <Users size={20} className="text-success" />
          </div>
          <p className="font-body text-[14px] font-semibold text-text-muted mb-1">Total Reach</p>
          <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">42,800</h4>
        </div>
        
        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow">
          <div className="w-10 h-10 rounded-full bg-secondary-light flex items-center justify-center mb-4">
             <BarChart3 size={20} className="text-secondary" />
          </div>
          <p className="font-body text-[14px] font-semibold text-text-muted mb-1">Avg Conversion Rate</p>
          <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">3.4%</h4>
        </div>
      </div>

      <h3 className="font-body text-[20px] font-extrabold text-text-main mb-6">All Campaigns</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {campaigns.map(campaign => (
          <div key={campaign.id} className="bg-surface border border-border rounded-[24px] p-6 card-shadow flex flex-col hover:border-text-muted/20 transition-all cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-body text-[18px] font-bold text-text-main leading-tight">{campaign.name}</h4>
              <span className={`px-2.5 py-1 rounded-md text-[12px] font-bold ${
                campaign.status === 'Active' ? 'bg-success-light text-success' :
                campaign.status === 'Draft' ? 'bg-surface-secondary text-text-muted' :
                'bg-warning-light text-warning-dark'
              }`}>
                {campaign.status}
              </span>
            </div>
            
            <p className="text-[14px] text-text-muted font-medium mb-4 line-clamp-2">
              {campaign.strategy || `Campaign for ${campaign.product} targeting ${campaign.audience}.`}
            </p>
            
            <div className="mt-auto space-y-3">
              <div className="flex items-center justify-between text-[13px] font-medium border-t border-border pt-3">
                <span className="text-text-muted">Budget</span>
                <span className="text-text-main font-bold">${campaign.budget.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-[13px] font-medium border-t border-border pt-3">
                <span className="text-text-muted">Channels</span>
                <span className="text-text-main font-bold">{campaign.channels?.join(', ') || 'Various'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showCreateModal && (
        <CreateCampaignModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
}

function CreateCampaignModal({ onClose }: { onClose: () => void }) {
  const { dispatch } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    product: '',
    audience: '',
    goal: '',
    budget: ''
  });
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/ai/generate-campaign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      setResult(data);
    } catch (e) {
      console.error(e);
      // Fallback
      setResult({
        strategy: 'AI Generation fallback: Leverage social proof via influencer unboxing.',
        headline: `New ${formData.product} Collection`,
        description: `Get ready for the ultimate ${formData.product} drop designed for ${formData.audience}.`,
        channels: ['Instagram', 'TikTok'],
        contentIdeas: ['Behind the scenes video', 'User testimonial carousel']
      });
    }
    setLoading(false);
  };

  const handleSave = () => {
    dispatch({
      type: 'ADD_CAMPAIGN',
      payload: {
        id: `camp-${Date.now()}`,
        name: formData.name || 'Untitled Campaign',
        product: formData.product,
        audience: formData.audience,
        goal: formData.goal,
        budget: Number(formData.budget) || 0,
        status: 'Draft',
        strategy: result?.strategy,
        headline: result?.headline,
        channels: result?.channels,
        createdAt: new Date().toISOString()
      }
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface w-full max-w-2xl rounded-[24px] border border-border shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center bg-surface-secondary/50">
          <h3 className="font-body text-[20px] font-extrabold text-text-main tracking-tight">Create AI Campaign</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center text-text-muted hover:text-text-main transition-colors">✕</button>
        </div>
        
        <div className="p-6 overflow-y-auto flex-1">
          {!result ? (
            <div className="space-y-4">
              <div>
                <label className="block text-[13px] font-bold text-text-muted mb-1.5">Campaign Name</label>
                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" placeholder="e.g. Summer Drop 2024" />
              </div>
              <div>
                <label className="block text-[13px] font-bold text-text-muted mb-1.5">Product / Service</label>
                <input type="text" value={formData.product} onChange={e => setFormData({...formData, product: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" placeholder="e.g. Urban Hoodies" />
              </div>
              <div>
                <label className="block text-[13px] font-bold text-text-muted mb-1.5">Target Audience</label>
                <input type="text" value={formData.audience} onChange={e => setFormData({...formData, audience: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" placeholder="e.g. Students 18-24" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold text-text-muted mb-1.5">Goal</label>
                  <input type="text" value={formData.goal} onChange={e => setFormData({...formData, goal: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" placeholder="e.g. Brand Awareness" />
                </div>
                <div>
                  <label className="block text-[13px] font-bold text-text-muted mb-1.5">Budget ($)</label>
                  <input type="number" value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" placeholder="5000" />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-primary-light border border-primary/20 rounded-[16px] p-5">
                <h4 className="font-bold text-primary mb-2 flex items-center gap-2"><Check size={18}/> AI Strategy Generated</h4>
                <p className="text-[14px] text-text-main font-medium">{result.strategy}</p>
              </div>
              
              <div>
                <h5 className="text-[12px] font-bold text-text-muted uppercase tracking-wider mb-2">Headline</h5>
                <p className="text-[20px] font-extrabold text-text-main">{result.headline}</p>
              </div>
              
              <div>
                <h5 className="text-[12px] font-bold text-text-muted uppercase tracking-wider mb-2">Description</h5>
                <p className="text-[14px] text-text-muted font-medium">{result.description}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-secondary p-4 rounded-[16px]">
                  <h5 className="text-[12px] font-bold text-text-muted uppercase tracking-wider mb-2">Channels</h5>
                  <ul className="list-disc pl-4 text-[14px] font-medium text-text-main">
                    {result.channels?.map((c: string, i: number) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
                <div className="bg-surface-secondary p-4 rounded-[16px]">
                  <h5 className="text-[12px] font-bold text-text-muted uppercase tracking-wider mb-2">Content Ideas</h5>
                  <ul className="list-disc pl-4 text-[14px] font-medium text-text-main">
                    {result.contentIdeas?.map((c: string, i: number) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-6 border-t border-border bg-surface flex justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2.5 border border-border rounded-[12px] font-bold text-sm text-text-main hover:bg-surface-secondary transition-colors">
            Cancel
          </button>
          {!result ? (
            <button 
              onClick={handleGenerate} 
              disabled={loading}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-[12px] font-bold text-sm hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? <RefreshCw size={18} className="animate-spin" /> : <Megaphone size={18} />}
              Generate with AI
            </button>
          ) : (
            <button 
              onClick={handleSave} 
              className="flex items-center gap-2 px-5 py-2.5 bg-success text-white rounded-[12px] font-bold text-sm hover:bg-green-700 transition-colors"
            >
              <Send size={18} />
              Save Draft
            </button>
          )}
        </div>
      </div>
    </div>
  );
}