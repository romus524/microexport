/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { AIWorkforceView } from './components/AIWorkforceView';
import { CustomersView } from './components/CustomersView';
import { TasksView } from './components/TasksView';
import { SalesView } from './components/SalesView';
import { MarketingView } from './components/MarketingView';
import { FinanceView } from './components/FinanceView';
import { MarketIntelligenceView } from './components/MarketIntelligenceView';
import { OpportunitiesView } from './components/OpportunitiesView';
import { ReportsView } from './components/ReportsView';
import { SettingsView } from './components/SettingsView';
import { AICommandView } from './components/AICommandView';
import { MobileNav } from './components/MobileNav';
import { ViewState } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');

  return (
    <div className="bg-dashboard text-text-main h-screen overflow-hidden flex font-body selection:bg-primary-light selection:text-primary">
      <div className="hidden md:block">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      </div>
      
      <main className="flex-1 flex flex-col h-full relative overflow-hidden pb-16 md:pb-0">
        <Header onViewChange={setCurrentView} />
        <div className="flex-1 overflow-y-auto no-scrollbar relative">
          {currentView === 'dashboard' && <DashboardView />}
          {currentView === 'ai-workforce' && <AIWorkforceView />}
          {currentView === 'customers' && <CustomersView />}
          {currentView === 'tasks' && <TasksView />}
          {currentView === 'sales' && <SalesView />}
          {currentView === 'marketing' && <MarketingView />}
          {currentView === 'finance' && <FinanceView />}
          {currentView === 'market-intelligence' && <MarketIntelligenceView />}
          {currentView === 'opportunities' && <OpportunitiesView />}
          {currentView === 'reports' && <ReportsView />}
          {currentView === 'settings' && <SettingsView />}
          {currentView === 'ai-command' && <AICommandView />}
        </div>
      </main>
      <MobileNav currentView={currentView} onViewChange={setCurrentView} />
    </div>
  );
}
