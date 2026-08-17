import { AppState } from '../types/models';

export const initialData: AppState = {
  customers: [
    { id: 'c1', name: 'Acme Corp', contactName: 'Sarah Jenkins', email: 'sarah@acme.com', phone: '555-0101', location: 'New York, NY', status: 'Active', spent: 12450, health: 'Good', lastContact: '2 days ago', createdAt: new Date().toISOString() },
    { id: 'c2', name: 'Globex Inc', contactName: 'Mark Cuban', email: 'mark@globex.com', phone: '555-0102', location: 'Austin, TX', status: 'At Risk', spent: 8200, health: 'Poor', lastContact: '14 days ago', createdAt: new Date().toISOString() },
    { id: 'c3', name: 'Soylent Corp', contactName: 'John Doe', email: 'john@soylent.com', phone: '555-0103', location: 'San Francisco, CA', status: 'Active', spent: 45000, health: 'Excellent', lastContact: '1 day ago', createdAt: new Date().toISOString() },
    { id: 'c4', name: 'Initech', contactName: 'Peter Gibbons', email: 'peter@initech.com', phone: '555-0104', location: 'Seattle, WA', status: 'Inactive', spent: 1200, health: 'N/A', lastContact: '45 days ago', createdAt: new Date().toISOString() },
    { id: 'c5', name: 'Umbrella Corp', contactName: 'Alice', email: 'alice@umbrella.com', phone: '555-0105', location: 'Chicago, IL', status: 'Active', spent: 104000, health: 'Excellent', lastContact: 'Today', createdAt: new Date().toISOString() },
  ],
  deals: [
    { id: 'd1', title: 'Q3 Wholesale Order', customerId: 'c1', value: 15000, stage: 'Proposal', priority: 'High', notes: 'Waiting on procurement approval.', createdAt: new Date().toISOString() },
    { id: 'd2', title: 'Custom Uniforms', customerId: 'c2', value: 5000, stage: 'Negotiation', priority: 'Medium', notes: 'Requested 10% discount.', createdAt: new Date().toISOString() },
    { id: 'd3', title: 'Retail Expansion', customerId: 'c3', value: 25000, stage: 'Won', priority: 'High', notes: 'Signed contract today.', createdAt: new Date().toISOString() },
    { id: 'd4', title: 'Winter Collection Initial', customerId: 'c5', value: 42000, stage: 'Qualified', priority: 'High', notes: 'Initial interest shown in lookbook.', createdAt: new Date().toISOString() },
    { id: 'd5', title: 'Promo Merch', customerId: 'c4', value: 2000, stage: 'New Lead', priority: 'Low', notes: 'Inquired via website form.', createdAt: new Date().toISOString() },
  ],
  campaigns: [
    { id: 'camp1', name: 'Summer Sneaker Drop', product: 'Premium Sneakers', audience: 'Urban Millennials', goal: 'Increase sales by 20%', budget: 5000, status: 'Active', channels: ['Instagram', 'TikTok'], createdAt: new Date().toISOString() },
    { id: 'camp2', name: 'Back to School Hoodies', product: 'Urban Hoodie', audience: 'Students 18-24', goal: 'Brand awareness', budget: 2000, status: 'Draft', createdAt: new Date().toISOString() },
  ],
  transactions: [
    { id: 't1', description: 'Wholesale Payment - Soylent', amount: 15000, type: 'income', category: 'Sales', date: new Date().toISOString(), paymentMethod: 'Wire Transfer' },
    { id: 't2', description: 'Facebook Ads', amount: 1200, type: 'expense', category: 'Marketing', date: new Date().toISOString(), paymentMethod: 'Credit Card' },
    { id: 't3', description: 'Fabric Supplier', amount: 4500, type: 'expense', category: 'Inventory', date: new Date().toISOString(), paymentMethod: 'ACH' },
    { id: 't4', description: 'Retail Sales (Weekly)', amount: 8400, type: 'income', category: 'Sales', date: new Date().toISOString(), paymentMethod: 'Stripe' },
  ],
  tasks: [
    { id: 'task1', title: 'Review Q3 Marketing Budget', assignee: 'Alex', due: 'Today', status: 'todo', priority: 'high', createdAt: new Date().toISOString() },
    { id: 'task2', title: 'Approve new email campaign draft', assignee: 'Marketing Agent', due: 'Today', status: 'todo', priority: 'medium', createdAt: new Date().toISOString() },
    { id: 'task3', title: 'Follow up with abandoned carts', assignee: 'Sales Agent', due: 'Tomorrow', status: 'in-progress', priority: 'high', createdAt: new Date().toISOString() },
    { id: 'task4', title: 'Generate weekly performance report', assignee: 'Strategy Agent', due: 'Friday', status: 'completed', priority: 'medium', createdAt: new Date().toISOString() },
  ],
  opportunities: [
    { id: 'o1', title: 'Recover Abandoned Customers', description: '8 customers are likely to convert with a 10% discount follow-up.', category: 'Sales', impact: 'High opportunity ($4,200)', confidence: 'High', status: 'New', agent: 'Sales Agent' },
    { id: 'o2', title: 'Expand Product Reach', description: 'Urban Hoodies showing 24% increased demand in the Pacific Northwest region.', category: 'Marketing', impact: 'Medium opportunity ($12,000/mo)', confidence: 'Medium', status: 'Reviewing', agent: 'Market Intelligence Agent' },
    { id: 'o3', title: 'Optimize Pricing', description: 'Premium Sneakers appear underpriced relative to current market demand elasticity.', category: 'Strategy', impact: 'Potential upside (+8% margin)', confidence: 'High', status: 'Approved', agent: 'Strategy Agent' },
  ],
  agentActions: [
    { id: 'aa1', agent: 'Market Research', action: 'Scraped Q3 Competitor Pricing', description: 'Analyzed 5 key competitors. Found Kigali Urban Wear is priced 12% below market average.', timestamp: new Date().toISOString(), status: 'COMPLETED' },
    { id: 'aa2', agent: 'Finance', action: 'AWS Spend Anomaly', description: 'Detected a $400 variance in cloud hosting spend this month.', timestamp: new Date().toISOString(), status: 'REQUIRES_APPROVAL' },
    { id: 'aa3', agent: 'Sales', action: 'Draft Enterprise Proposals', description: 'Drafting proposals for 3 high-value inbound leads.', timestamp: new Date().toISOString(), status: 'WORKING' },
  ]
};