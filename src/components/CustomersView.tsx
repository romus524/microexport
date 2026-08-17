import { Search, Plus, Filter, MoreHorizontal, ArrowUpRight, ArrowDownRight, Mail, Phone, X } from 'lucide-react';
import { useAppContext } from '../store/AppContext';
import React, { useState } from 'react';
import { Customer } from '../types/models';

export function CustomersView() {
  const { state, dispatch } = useAppContext();
  const customers = state.customers;
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const activeCount = customers.filter(c => c.status === 'Active').length;
  const churnRate = customers.length ? ((customers.filter(c => c.status === 'Inactive').length / customers.length) * 100).toFixed(1) : 0;
  
  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 p-6 md:p-10 max-w-[1600px] mx-auto w-full pb-32">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-6 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">Customers</h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">Manage relationships and track customer health.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-5 py-2.5 rounded-[14px] font-semibold text-sm transition-colors shadow-sm"
          >
            <Plus size={18} />
            Add Customer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow flex flex-col gap-2">
          <p className="font-body text-[14px] font-semibold text-text-muted">Total Customers</p>
          <div className="flex items-end gap-3">
            <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">{customers.length}</h4>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow flex flex-col gap-2">
          <p className="font-body text-[14px] font-semibold text-text-muted">Active Engagement</p>
          <div className="flex items-end gap-3">
            <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">{activeCount}</h4>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-[20px] p-6 card-shadow flex flex-col gap-2">
          <p className="font-body text-[14px] font-semibold text-text-muted">Churn Rate</p>
          <div className="flex items-end gap-3">
            <h4 className="font-body text-[32px] font-extrabold text-text-main leading-tight">{churnRate}%</h4>
          </div>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-[24px] card-shadow overflow-hidden flex flex-col">
        <div className="p-4 border-b border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search customers..." 
              className="w-full pl-10 pr-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] font-body text-[14px] focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-[12px] text-text-main font-semibold text-sm hover:bg-surface-secondary transition-colors w-full sm:w-auto justify-center">
            <Filter size={16} />
            Filter
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body">
            <thead className="bg-surface-secondary border-b border-border">
              <tr>
                <th className="px-6 py-4 text-[12px] font-bold text-text-muted uppercase tracking-wider">Company</th>
                <th className="px-6 py-4 text-[12px] font-bold text-text-muted uppercase tracking-wider hidden md:table-cell">Contact</th>
                <th className="px-6 py-4 text-[12px] font-bold text-text-muted uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-[12px] font-bold text-text-muted uppercase tracking-wider hidden lg:table-cell">Total Spent</th>
                <th className="px-6 py-4 text-[12px] font-bold text-text-muted uppercase tracking-wider">Health</th>
                <th className="px-6 py-4 text-[12px] font-bold text-text-muted uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-surface-secondary/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-text-main text-[15px]">{customer.name}</div>
                    <div className="text-text-muted text-[13px] md:hidden">{customer.contactName}</div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <div className="font-medium text-text-main text-[14px]">{customer.contactName}</div>
                    <div className="text-text-muted text-[13px]">{customer.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-[12px] font-bold ${
                      customer.status === 'Active' ? 'bg-success-light text-success' :
                      customer.status === 'At Risk' ? 'bg-warning-light text-yellow-700' :
                      'bg-surface-secondary text-text-muted'
                    }`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell font-medium text-text-main text-[14px]">
                    ${customer.spent.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                     <span className={`flex items-center gap-1.5 text-[14px] font-bold ${
                       customer.health === 'Excellent' ? 'text-success' :
                       customer.health === 'Good' ? 'text-primary' :
                       customer.health === 'Poor' ? 'text-critical' :
                       'text-text-muted'
                     }`}>
                       {customer.health !== 'N/A' && <div className={`w-2 h-2 rounded-full ${
                          customer.health === 'Excellent' ? 'bg-success' :
                          customer.health === 'Good' ? 'bg-primary' : 'bg-critical'
                       }`}></div>}
                       {customer.health}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-text-muted hover:text-primary transition-colors hidden sm:block">
                        <Mail size={18} />
                      </button>
                      <button className="p-2 text-text-muted hover:text-primary transition-colors hidden sm:block">
                        <Phone size={18} />
                      </button>
                      <button className="p-2 text-text-muted hover:text-text-main transition-colors">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-text-muted font-medium">No customers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {showAddModal && <AddCustomerModal onClose={() => setShowAddModal(false)} />}
    </div>
  );
}

function AddCustomerModal({ onClose }: { onClose: () => void }) {
  const { dispatch } = useAppContext();
  const [formData, setFormData] = useState({
    name: '', contactName: '', email: '', phone: '', location: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({
      type: 'ADD_CUSTOMER',
      payload: {
        id: `c-${Date.now()}`,
        ...formData,
        status: 'Active',
        spent: 0,
        health: 'Good',
        lastContact: 'Today',
        createdAt: new Date().toISOString()
      }
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface w-full max-w-lg rounded-[24px] border border-border shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h3 className="font-body text-[20px] font-extrabold text-text-main tracking-tight">Add Customer</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-surface-secondary flex items-center justify-center text-text-muted hover:text-text-main transition-colors"><X size={18}/></button>
        </div>
        <div className="p-6 overflow-y-auto">
          <form id="add-customer-form" onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[13px] font-bold text-text-muted mb-1.5">Company Name</label>
              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" />
            </div>
            <div>
              <label className="block text-[13px] font-bold text-text-muted mb-1.5">Contact Name</label>
              <input required type="text" value={formData.contactName} onChange={e => setFormData({...formData, contactName: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-bold text-text-muted mb-1.5">Email</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" />
              </div>
              <div>
                <label className="block text-[13px] font-bold text-text-muted mb-1.5">Phone</label>
                <input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" />
              </div>
            </div>
            <div>
              <label className="block text-[13px] font-bold text-text-muted mb-1.5">Location</label>
              <input type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" />
            </div>
          </form>
        </div>
        <div className="p-6 border-t border-border flex justify-end gap-3 bg-surface">
          <button onClick={onClose} className="px-5 py-2.5 border border-border rounded-[12px] font-bold text-sm text-text-main hover:bg-surface-secondary transition-colors">Cancel</button>
          <button type="submit" form="add-customer-form" className="px-5 py-2.5 bg-primary text-white rounded-[12px] font-bold text-sm hover:bg-blue-700 transition-colors">Save Customer</button>
        </div>
      </div>
    </div>
  );
}
