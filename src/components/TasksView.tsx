import { CheckSquare, Circle, CheckCircle2, Clock, MoreVertical, Plus, Calendar, AlertCircle, X } from 'lucide-react';
import { useAppContext } from '../store/AppContext';
import React, { useState } from 'react';

export function TasksView() {
  const { state, dispatch } = useAppContext();
  const { tasks } = state;
  const [filter, setFilter] = useState('All Tasks');
  const [showAddModal, setShowAddModal] = useState(false);

  const completed = tasks.filter(t => t.status === 'completed').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const pending = tasks.filter(t => t.status === 'todo').length;
  const total = tasks.length || 1;

  const filteredTasks = tasks.filter(t => {
    if (filter === 'Completed') return t.status === 'completed';
    if (filter === 'Needs Approval') return t.status === 'in-progress';
    return true;
  });

  const toggleStatus = (id: string, current: string) => {
    const nextStatus = current === 'completed' ? 'todo' : 'completed';
    const task = tasks.find(t => t.id === id);
    if (task) {
      dispatch({ type: 'UPDATE_TASK', payload: { ...task, status: nextStatus as any } });
    }
  };

  return (
    <div className="flex-1 p-6 md:p-10 max-w-[1600px] mx-auto w-full pb-32">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-6 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">Tasks</h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">Coordinate work between you and your AI agents.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-5 py-2.5 rounded-[14px] font-semibold text-sm transition-colors shadow-sm"
          >
            <Plus size={18} />
            New Task
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Task List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface border border-border rounded-[24px] p-2 card-shadow">
            
            <div className="flex items-center justify-between p-4 border-b border-border mb-2">
              <h3 className="font-body text-[18px] font-extrabold text-text-main">My Tasks & Approvals</h3>
              <div className="flex gap-2">
                <select value={filter} onChange={e => setFilter(e.target.value)} className="bg-surface-secondary border border-border rounded-[10px] px-3 py-1.5 text-[13px] font-semibold text-text-main focus:outline-none">
                  <option>All Tasks</option>
                  <option>Needs Approval</option>
                  <option>Completed</option>
                </select>
              </div>
            </div>

            <div className="space-y-1 p-2">
              {filteredTasks.map((task) => (
                <div key={task.id} className="group flex items-start sm:items-center gap-4 p-4 rounded-[16px] hover:bg-surface-secondary transition-colors cursor-pointer">
                  <button onClick={() => toggleStatus(task.id, task.status)} className="mt-1 sm:mt-0 flex-shrink-0 text-text-muted hover:text-primary transition-colors">
                    {task.status === 'completed' ? (
                      <CheckCircle2 size={24} className="text-success" />
                    ) : task.status === 'in-progress' ? (
                      <Clock size={24} className="text-primary" />
                    ) : (
                      <Circle size={24} />
                    )}
                  </button>
                  <div className="flex-1">
                    <h4 className={`font-body text-[15px] font-bold ${task.status === 'completed' ? 'text-text-muted line-through' : 'text-text-main'}`}>
                      {task.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-3 mt-1.5">
                      <span className="flex items-center gap-1.5 text-[12px] font-semibold text-text-muted">
                        <div className="w-5 h-5 rounded-full bg-border flex items-center justify-center text-[10px] text-text-main font-bold">
                          {task.assignee.charAt(0)}
                        </div>
                        {task.assignee}
                      </span>
                      <span className={`flex items-center gap-1 text-[12px] font-bold ${
                        task.due === 'Today' ? 'text-warning-dark' : 'text-text-muted'
                      }`}>
                        <Calendar size={14} />
                        {task.due}
                      </span>
                      {task.priority === 'high' && (
                         <span className="flex items-center gap-1 text-[12px] font-bold text-critical">
                           <AlertCircle size={14} /> High
                         </span>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}
                    className="opacity-0 group-hover:opacity-100 p-2 text-text-muted hover:text-critical transition-all"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
              {filteredTasks.length === 0 && (
                <div className="p-8 text-center text-text-muted font-medium">No tasks found.</div>
              )}
            </div>

          </div>
        </div>

        {/* Sidebar Status */}
        <div className="space-y-6">
          <div className="bg-surface border border-border rounded-[24px] p-6 card-shadow flex flex-col">
            <h3 className="font-body text-[18px] font-extrabold text-text-main mb-6">Task Overview</h3>
            
            <div className="space-y-5">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-body text-[14px] font-bold text-text-muted">Completed</span>
                  <span className="font-body text-[14px] font-extrabold text-text-main">{completed}</span>
                </div>
                <div className="h-2 w-full bg-surface-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-success rounded-full transition-all" style={{ width: `${(completed/total)*100}%` }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-body text-[14px] font-bold text-text-muted">In Progress</span>
                  <span className="font-body text-[14px] font-extrabold text-text-main">{inProgress}</span>
                </div>
                <div className="h-2 w-full bg-surface-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${(inProgress/total)*100}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-body text-[14px] font-bold text-text-muted">Pending</span>
                  <span className="font-body text-[14px] font-extrabold text-text-main">{pending}</span>
                </div>
                <div className="h-2 w-full bg-surface-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-border rounded-full transition-all" style={{ width: `${(pending/total)*100}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showAddModal && <AddTaskModal onClose={() => setShowAddModal(false)} dispatch={dispatch} />}
    </div>
  );
}

function AddTaskModal({ onClose, dispatch }: any) {
  const [formData, setFormData] = useState({
    title: '', assignee: 'Me', due: 'Today', priority: 'medium'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({
      type: 'ADD_TASK',
      payload: {
        id: `t-${Date.now()}`,
        title: formData.title,
        assignee: formData.assignee,
        due: formData.due,
        priority: formData.priority,
        status: 'todo',
        createdAt: new Date().toISOString()
      }
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface w-full max-w-md rounded-[24px] border border-border shadow-2xl p-6">
        <h3 className="font-body text-[20px] font-extrabold text-text-main mb-4">New Task</h3>
        <form id="add-task-form" onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[13px] font-bold text-text-muted mb-1.5">Task Title</label>
            <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-bold text-text-muted mb-1.5">Assignee</label>
              <select value={formData.assignee} onChange={e => setFormData({...formData, assignee: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]">
                <option value="Me">Me (Alex)</option>
                <option value="Sales Agent">Sales Agent</option>
                <option value="Marketing Agent">Marketing Agent</option>
                <option value="Strategy Agent">Strategy Agent</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-bold text-text-muted mb-1.5">Due</label>
              <input type="text" value={formData.due} onChange={e => setFormData({...formData, due: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]" placeholder="Today, Tomorrow..." />
            </div>
          </div>
          <div>
            <label className="block text-[13px] font-bold text-text-muted mb-1.5">Priority</label>
            <select value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})} className="w-full px-4 py-2.5 bg-surface-secondary border border-border rounded-[12px] focus:outline-none focus:border-primary text-[14px]">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </form>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2.5 border border-border rounded-[12px] font-bold text-sm text-text-main hover:bg-surface-secondary transition-colors">Cancel</button>
          <button type="submit" form="add-task-form" className="px-5 py-2.5 bg-primary text-white rounded-[12px] font-bold text-sm hover:bg-blue-700 transition-colors">Save Task</button>
        </div>
      </div>
    </div>
  );
}
