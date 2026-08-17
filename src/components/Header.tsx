import { Search, Bell, Plus, User, Building, Cpu, Settings, LogOut, CheckCircle, ChevronDown } from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';
import { ViewState } from '../types';

interface HeaderProps {
  onViewChange?: (view: ViewState) => void;
}

export function Header({ onViewChange }: HeaderProps) {
  const [showAiMenu, setShowAiMenu] = useState(false);
  const [showCompanyMenu, setShowCompanyMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const aiRef = useRef<HTMLDivElement>(null);
  const companyRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (aiRef.current && !aiRef.current.contains(event.target as Node)) setShowAiMenu(false);
      if (companyRef.current && !companyRef.current.contains(event.target as Node)) setShowCompanyMenu(false);
      if (userRef.current && !userRef.current.contains(event.target as Node)) setShowUserMenu(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-surface/80 backdrop-blur-md sticky top-0 w-full h-[72px] border-b border-border flex justify-between items-center px-6 md:px-10 z-40">
      
      <div className="flex items-center gap-6 flex-1">
        <span className="md:hidden font-body text-xl font-bold text-text-main tracking-tight">MicroExport AI</span>
        
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
          <input 
            className="w-full bg-surface-secondary border border-transparent rounded-[14px] pl-10 pr-12 py-2.5 font-body text-sm text-text-main focus:bg-surface focus:border-primary focus:ring-2 focus:ring-primary-light focus:outline-none transition-all placeholder:text-text-muted placeholder:font-medium" 
            placeholder="Search your business..." 
            type="text" 
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center bg-surface border border-border rounded px-1.5 py-0.5 shadow-sm">
            <span className="text-[10px] font-medium text-text-muted">⌘ K</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button className="h-10 w-10 rounded-full hover:bg-surface-secondary flex items-center justify-center text-text-muted hover:text-text-main transition-colors relative" onClick={() => { if(onViewChange) onViewChange('reports') }}>
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-critical border-2 border-surface"></span>
          </button>
          
          {/* AI Active Dropdown */}
          <div className="relative" ref={aiRef}>
            <button 
              className={`h-10 px-3 rounded-full flex items-center gap-2 text-text-muted transition-colors ${showAiMenu ? 'bg-surface-secondary text-text-main' : 'hover:bg-surface-secondary hover:text-text-main'}`}
              onClick={() => setShowAiMenu(!showAiMenu)}
            >
               <div className="relative flex items-center justify-center">
                  <Cpu size={20} />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success border-2 border-surface"></span>
               </div>
               <span className="text-sm font-semibold hidden lg:block">AI Active</span>
            </button>
            {showAiMenu && (
              <div className="absolute right-0 top-[calc(100%+8px)] w-64 bg-surface border border-border rounded-[16px] shadow-lg p-2 animate-in fade-in slide-in-from-top-2">
                <div className="p-3 border-b border-border">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-success"></div>
                    <span className="text-[14px] font-bold text-text-main">System Online</span>
                  </div>
                  <p className="text-[12px] text-text-muted">Gemini Pro 1.5 is actively monitoring your business context.</p>
                </div>
                <div className="p-2 space-y-1">
                  <button className="w-full text-left px-3 py-2 hover:bg-surface-secondary rounded-[8px] text-[13px] font-medium text-text-main flex items-center justify-between" onClick={() => { if(onViewChange) onViewChange('ai-workforce'); setShowAiMenu(false); }}>
                    <span>Task Automation</span>
                    <span className="text-[11px] bg-success/10 text-success px-2 py-0.5 rounded-full font-bold">ON</span>
                  </button>
                  <button className="w-full text-left px-3 py-2 hover:bg-surface-secondary rounded-[8px] text-[13px] font-medium text-text-main flex items-center justify-between" onClick={() => { if(onViewChange) onViewChange('market-intelligence'); setShowAiMenu(false); }}>
                    <span>Market Intelligence</span>
                    <span className="text-[11px] bg-success/10 text-success px-2 py-0.5 rounded-full font-bold">ON</span>
                  </button>
                  <button className="w-full text-left px-3 py-2 hover:bg-surface-secondary rounded-[8px] text-[13px] font-medium text-text-main flex items-center justify-between">
                    <span>Auto-Draft Responses</span>
                    <span className="text-[11px] bg-surface-bg text-text-muted border border-border px-2 py-0.5 rounded-full font-bold">OFF</span>
                  </button>
                </div>
              </div>
            )}
          </div>
          
          <div className="h-6 w-px bg-border mx-1"></div>

          {/* Company Dropdown */}
          <div className="relative" ref={companyRef}>
            <button 
              className={`h-10 px-2 rounded-full flex items-center gap-2 transition-colors ${showCompanyMenu ? 'bg-surface-secondary text-text-main' : 'hover:bg-surface-secondary text-text-main'}`}
              onClick={() => setShowCompanyMenu(!showCompanyMenu)}
            >
              <Building size={20} className="text-text-muted" />
              <span className="text-sm font-semibold hidden xl:block">Acme Corp</span>
              <ChevronDown size={14} className="text-text-muted hidden xl:block" />
            </button>
            {showCompanyMenu && (
              <div className="absolute right-0 top-[calc(100%+8px)] w-56 bg-surface border border-border rounded-[16px] shadow-lg p-2 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 py-2 mb-1">
                  <p className="text-[11px] font-bold text-text-muted uppercase tracking-wider">Switch Workspace</p>
                </div>
                <button className="w-full text-left px-3 py-2.5 bg-surface-secondary rounded-[8px] text-[13px] font-bold text-text-main flex items-center justify-between" onClick={() => setShowCompanyMenu(false)}>
                  <span>Acme Corp</span>
                  <CheckCircle size={14} className="text-primary" />
                </button>
                <button className="w-full text-left px-3 py-2.5 hover:bg-surface-secondary rounded-[8px] text-[13px] font-medium text-text-muted flex items-center justify-between" onClick={() => alert('Feature coming soon: Multi-workspace support')}>
                  <span>Global Ventures LLC</span>
                </button>
                <div className="h-px bg-border my-1"></div>
                <button className="w-full text-left px-3 py-2.5 hover:bg-surface-secondary rounded-[8px] text-[13px] font-medium text-text-main flex items-center gap-2" onClick={() => alert('Opening new workspace creator...')}>
                  <Plus size={16} className="text-text-muted" /> Create Workspace
                </button>
              </div>
            )}
          </div>
          
          {/* User Dropdown */}
          <div className="relative" ref={userRef}>
            <button 
              className="h-10 w-10 rounded-full bg-surface-secondary border border-border flex items-center justify-center text-text-main hover:bg-border transition-colors ml-1 overflow-hidden"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
               <User size={18} className="text-text-muted" />
            </button>
            {showUserMenu && (
              <div className="absolute right-0 top-[calc(100%+8px)] w-56 bg-surface border border-border rounded-[16px] shadow-lg p-2 animate-in fade-in slide-in-from-top-2">
                <div className="p-3 border-b border-border mb-1">
                  <p className="text-[14px] font-bold text-text-main">Alex Founder</p>
                  <p className="text-[12px] text-text-muted">alex@acmecorp.com</p>
                </div>
                <button className="w-full text-left px-3 py-2 hover:bg-surface-secondary rounded-[8px] text-[13px] font-medium text-text-main flex items-center gap-2" onClick={() => { if(onViewChange) onViewChange('settings'); setShowUserMenu(false); }}>
                  <User size={16} className="text-text-muted" /> My Profile
                </button>
                <button className="w-full text-left px-3 py-2 hover:bg-surface-secondary rounded-[8px] text-[13px] font-medium text-text-main flex items-center gap-2" onClick={() => { if(onViewChange) onViewChange('settings'); setShowUserMenu(false); }}>
                  <Settings size={16} className="text-text-muted" /> Account Settings
                </button>
                <div className="h-px bg-border my-1"></div>
                <button className="w-full text-left px-3 py-2 hover:bg-surface-secondary rounded-[8px] text-[13px] font-medium text-critical flex items-center gap-2" onClick={() => alert('Logging out...')}>
                  <LogOut size={16} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
        
        <button 
          className="hidden sm:flex px-5 py-2.5 bg-primary text-white font-body text-sm font-semibold rounded-[12px] hover:bg-blue-700 transition-colors shadow-sm items-center gap-2"
          onClick={() => { if(onViewChange) onViewChange('ai-command'); }}
        >
          <Plus size={18} />
          Create Action
        </button>
      </div>
    </header>
  );
}
