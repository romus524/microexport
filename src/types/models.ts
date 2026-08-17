export interface Customer {
  id: string;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  location: string;
  status: 'Active' | 'At Risk' | 'Inactive';
  spent: number;
  health: 'Excellent' | 'Good' | 'Poor' | 'N/A';
  lastContact: string;
  createdAt: string;
}

export interface Deal {
  id: string;
  title: string;
  customerId: string;
  value: number;
  stage: 'New Lead' | 'Contacted' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost';
  priority: 'Low' | 'Medium' | 'High';
  notes: string;
  createdAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  product: string;
  audience: string;
  goal: string;
  budget: number;
  status: 'Draft' | 'Pending Approval' | 'Scheduled' | 'Active' | 'Completed';
  strategy?: string;
  headline?: string;
  channels?: string[];
  createdAt: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  paymentMethod: string;
}

export interface Task {
  id: string;
  title: string;
  assignee: string;
  due: string;
  status: 'todo' | 'in-progress' | 'completed' | 'overdue';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: string;
}

export interface Opportunity {
  id: string;
  title: string;
  description: string;
  category: string;
  impact: string;
  confidence: 'Low' | 'Medium' | 'High';
  status: 'New' | 'Reviewing' | 'Approved' | 'In Progress' | 'Completed' | 'Dismissed';
  agent: string;
}

export interface AgentAction {
  id: string;
  agent: string;
  action: string;
  description: string;
  timestamp: string;
  status: 'WORKING' | 'COMPLETED' | 'REQUIRES_APPROVAL' | 'FAILED' | 'PAUSED';
}

export interface AppState {
  customers: Customer[];
  deals: Deal[];
  campaigns: Campaign[];
  transactions: Transaction[];
  tasks: Task[];
  opportunities: Opportunity[];
  agentActions: AgentAction[];
}
