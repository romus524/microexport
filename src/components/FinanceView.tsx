import { Landmark, ArrowUpRight, ArrowDownRight, Filter, Search, Plus } from 'lucide-react';
import { useAppContext } from '../store/AppContext';
import { useState } from 'react';

export function FinanceView() {
  const { state, dispatch } = useAppContext();
  const { transactions } = state;
  const [showAddModal, setShowAddModal] = useState(false);

  const revenue = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const profit = revenue - expenses;
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0;

  return (
    <div className="flex-1 p-6 md:p-10 max-w-[1600px] mx-auto w-full pb-32">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-6 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">Finance</h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">Track revenue, expenses, and overall business health.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-5 py-2.5 rounded-[14px] font-semibold text-sm transition-colors shadow-sm"
          >
            <Plus size={18} />
            Add Transaction
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow flex flex-col gap-2">
          <p className="font-body text-[14px] font-semibold text-text-muted">Total Revenue</p>
          <div className="flex items-end gap-3">
            <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">${revenue.toLocaleString()}</h4>
            <span className="font-body text-[13px] font-bold text-success flex items-center gap-1 mb-2"><ArrowUpRight size={14} /> 18%</span>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow flex flex-col gap-2">
          <p className="font-body text-[14px] font-semibold text-text-muted">Total Expenses</p>
          <div className="flex items-end gap-3">
            <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">${expenses.toLocaleString()}</h4>
            <span className="font-body text-[13px] font-bold text-critical flex items-center gap-1 mb-2"><ArrowDownRight size={14} /> 4%</span>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow flex flex-col gap-2">
          <p className="font-body text-[14px] font-semibold text-text-muted">Net Profit</p>
          <div className="flex items-end gap-3">
            <h4 className="font-body text-[32px] font-extrabold text-success leading-tight">${profit.toLocaleString()}</h4>
            <span className="font-body text-[13px] font-bold text-text-muted mb-2">{margin.toFixed(1)}% margin</span>
          </div>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-[24px] card-shadow overflow-hidden flex flex-col">
        <div className="p-4 border-b border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <h3 className="font-body text-[18px] font-extrabold text-text-main px-2">Transactions</h3>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
              <input type="text" placeholder="Search..." className="w-full pl-9 pr-4 py-2 bg-surface-secondary border border-border rounded-[10px] text-[13px] focus:outline-none focus:border-primary" />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 border border-border rounded-[10px] text-text-main font-semibold text-sm hover:bg-surface-secondary" onClick={() => alert('Filter options coming soon...')}>
              <Filter size={16} /> Filter
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body">
            <thead className="bg-surface-secondary border-b border-border">
              <tr>
                <th className="px-6 py-4 text-[12px] font-bold text-text-muted uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-[12px] font-bold text-text-muted uppercase tracking-wider">Description</th>
                <th className="px-6 py-4 text-[12px] font-bold text-text-muted uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-[12px] font-bold text-text-muted uppercase tracking-wider">Method</th>
                <th className="px-6 py-4 text-[12px] font-bold text-text-muted uppercase tracking-wider text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {transactions.map(t => (
                <tr key={t.id} className="hover:bg-surface-secondary/50 transition-colors">
                  <td className="px-6 py-4 text-[14px] text-text-muted font-medium">{new Date(t.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-bold text-text-main text-[15px]">{t.description}</td>
                  <td className="px-6 py-4 text-[14px] text-text-muted">{t.category}</td>
                  <td className="px-6 py-4 text-[13px] font-medium text-text-muted">{t.paymentMethod}</td>
                  <td className={`px-6 py-4 text-right font-bold text-[15px] ${t.type === 'income' ? 'text-success' : 'text-text-main'}`}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface w-full max-w-md rounded-[24px] border border-border shadow-2xl p-6">
            <h3 className="font-body text-[20px] font-extrabold text-text-main mb-4">Add Transaction</h3>
            {/* Simple mock form for demo purposes */}
            <p className="text-text-muted text-sm mb-6">Demo mode: new transactions will be added with random values.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 border border-border rounded-lg">Cancel</button>
              <button 
                onClick={() => {
                  dispatch({ type: 'ADD_TRANSACTION', payload: {
                    id: `t-${Date.now()}`,
                    description: 'New Demo Sale',
                    amount: Math.floor(Math.random() * 5000) + 100,
                    type: 'income',
                    category: 'Sales',
                    date: new Date().toISOString(),
                    paymentMethod: 'Credit Card'
                  }});
                  setShowAddModal(false);
                }} 
                className="px-4 py-2 bg-primary text-white rounded-lg font-bold"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}