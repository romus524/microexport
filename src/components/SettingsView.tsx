import { Settings, User, Bell, Shield, Database, Sparkles } from 'lucide-react';
import { useState } from 'react';

export function SettingsView() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'business', label: 'Business Details', icon: Database },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'ai', label: 'AI Preferences', icon: Sparkles },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <div className="flex-1 p-6 md:p-10 max-w-[1600px] mx-auto w-full pb-32">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-6 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">Settings</h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">Manage your workspace and AI configurations.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-64 flex-shrink-0 space-y-1">
          {tabs.map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-[12px] font-bold text-[14px] transition-colors ${
                activeTab === tab.id 
                  ? 'bg-primary-light text-primary' 
                  : 'text-text-muted hover:bg-surface-secondary hover:text-text-main'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1">
          <div className="bg-surface border border-border rounded-[24px] p-6 md:p-8 card-shadow">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h3 className="font-body text-[20px] font-extrabold text-text-main mb-6">Profile Settings</h3>
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-20 h-20 rounded-full bg-surface-secondary border border-border flex items-center justify-center text-text-muted text-[24px] font-bold">
                    KU
                  </div>
                  <button className="px-4 py-2 border border-border rounded-[10px] font-bold text-[13px] hover:bg-surface-secondary">
                    Change Avatar
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[13px] font-bold text-text-muted mb-1.5">Full Name</label>
                    <input type="text" defaultValue="Alex Founder" className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px] font-medium" />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-text-muted mb-1.5">Email Address</label>
                    <input type="email" defaultValue="alex@kigaliurban.com" className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px] font-medium" />
                  </div>
                </div>
                
                <div className="pt-6 border-t border-border flex justify-end">
                  <button className="px-6 py-2.5 bg-primary text-white rounded-[12px] font-bold text-[14px] hover:bg-blue-700 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            )}
            
            {activeTab === 'business' && (
              <div className="space-y-6">
                <h3 className="font-body text-[20px] font-extrabold text-text-main mb-6">Business Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[13px] font-bold text-text-muted mb-1.5">Company Name</label>
                    <input type="text" defaultValue="Kigali Urban Wear" className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px] font-medium" />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-text-muted mb-1.5">Industry</label>
                    <input type="text" defaultValue="Fashion Retail" className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px] font-medium" />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-text-muted mb-1.5">Company Description (used by AI Agents)</label>
                    <textarea rows={4} defaultValue="Premium urban streetwear brand focusing on sustainable materials and limited edition drops for young adults." className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px] font-medium resize-none"></textarea>
                  </div>
                </div>
                <div className="pt-6 border-t border-border flex justify-end">
                  <button className="px-6 py-2.5 bg-primary text-white rounded-[12px] font-bold text-[14px] hover:bg-blue-700 transition-colors">
                    Update Profile
                  </button>
                </div>
              </div>
            )}
            
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h3 className="font-body text-[20px] font-extrabold text-text-main mb-6">Notification Preferences</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-border rounded-[12px]">
                    <div>
                      <h4 className="font-bold text-[14px] text-text-main">Email Summaries</h4>
                      <p className="text-[13px] text-text-muted">Receive daily AI-generated business summaries.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-primary focus:ring-primary" />
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-[12px]">
                    <div>
                      <h4 className="font-bold text-[14px] text-text-main">New Deal Alerts</h4>
                      <p className="text-[13px] text-text-muted">Get notified when a high-value deal enters the pipeline.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-primary focus:ring-primary" />
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-[12px]">
                    <div>
                      <h4 className="font-bold text-[14px] text-text-main">Task Reminders</h4>
                      <p className="text-[13px] text-text-muted">Reminders for overdue or upcoming tasks.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-border text-primary focus:ring-primary" />
                  </div>
                </div>
                <div className="pt-6 border-t border-border flex justify-end">
                  <button className="px-6 py-2.5 bg-primary text-white rounded-[12px] font-bold text-[14px] hover:bg-blue-700 transition-colors" onClick={() => alert('Preferences saved')}>
                    Save Preferences
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-6">
                <h3 className="font-body text-[20px] font-extrabold text-text-main mb-6">AI Configuration</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[13px] font-bold text-text-muted mb-1.5">AI Response Style</label>
                    <select className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px] font-medium">
                      <option>Professional & Concise</option>
                      <option>Friendly & Explanatory</option>
                      <option>Highly Technical</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-text-muted mb-1.5">Automated Task Generation</label>
                    <select className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px] font-medium">
                      <option>Suggest tasks only</option>
                      <option>Auto-create tasks from deals</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                </div>
                <div className="pt-6 border-t border-border flex justify-end">
                  <button className="px-6 py-2.5 bg-primary text-white rounded-[12px] font-bold text-[14px] hover:bg-blue-700 transition-colors" onClick={() => alert('AI Settings saved')}>
                    Save AI Settings
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <h3 className="font-body text-[20px] font-extrabold text-text-main mb-6">Security Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-border rounded-[12px]">
                    <div>
                      <h4 className="font-bold text-[14px] text-text-main">Two-Factor Authentication</h4>
                      <p className="text-[13px] text-text-muted">Secure your account with 2FA.</p>
                    </div>
                    <button className="px-4 py-1.5 bg-surface-secondary border border-border rounded-[8px] text-[13px] font-bold hover:bg-border transition-colors">Enable</button>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-[12px]">
                    <div>
                      <h4 className="font-bold text-[14px] text-text-main">Password</h4>
                      <p className="text-[13px] text-text-muted">Last changed 3 months ago.</p>
                    </div>
                    <button className="px-4 py-1.5 bg-surface-secondary border border-border rounded-[8px] text-[13px] font-bold hover:bg-border transition-colors">Change</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}