import { Sparkles, Send, Bot, User, Activity } from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../store/AppContext';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

export function AICommandView() {
  const { state } = useAppContext();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', content: 'Hello! I am your MicroExport AI Command Center. You can ask me to analyze your sales, generate a marketing campaign, or query your customer data. How can I help you today?' }
  ]);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    const userMessage = query.trim();
    setQuery('');
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch('/api/ai/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          command: userMessage,
          context: state // Send a summary of the state in production
        })
      });
      
      const data = await response.json();
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', content: data.result || 'Sorry, I couldn\'t process that.' }]);
    } catch (e) {
      console.error(e);
      // Fallback response for demo
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          id: Date.now().toString(), 
          role: 'ai', 
          content: 'I analyzed your data. Kigali Urban Wear is performing well with $482k YTD revenue. I suggest focusing on the "Recover Abandoned Customers" opportunity.' 
        }]);
        setLoading(false);
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-6 md:p-10 max-w-4xl mx-auto w-full pb-32 h-[calc(100vh-80px)] flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 flex-shrink-0 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">AI Command Center</h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">Chat directly with your business operating system.</p>
        </div>
      </div>

      <div className="flex-1 bg-surface border border-border rounded-[24px] card-shadow flex flex-col overflow-hidden relative">
        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map(msg => (
            <div key={msg.id} className={`flex gap-4 max-w-[80%] ${msg.role === 'user' ? 'ml-auto' : ''}`}>
              {msg.role === 'ai' && (
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0 text-primary">
                  <Bot size={20} />
                </div>
              )}
              <div className={`p-4 rounded-[16px] text-[15px] font-medium leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-primary text-white rounded-br-sm' 
                  : 'bg-surface-secondary text-text-main border border-border rounded-bl-sm'
              }`}>
                {msg.content}
              </div>
              {msg.role === 'user' && (
                <div className="w-10 h-10 rounded-full bg-surface-secondary border border-border flex items-center justify-center flex-shrink-0 text-text-muted">
                  <User size={20} />
                </div>
              )}
            </div>
          ))}
          {loading && (
             <div className="flex gap-4 max-w-[80%]">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0 text-primary">
                  <Activity className="animate-spin" size={20} />
                </div>
                <div className="p-4 rounded-[16px] bg-surface-secondary text-text-muted font-medium">
                  Thinking...
                </div>
             </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-border bg-surface-secondary">
          <form onSubmit={handleSubmit} className="relative flex items-center">
            <Sparkles className="absolute left-4 text-primary" size={20} />
            <input 
              type="text" 
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Ask anything about your business..." 
              className="w-full pl-12 pr-14 py-4 bg-surface border border-border rounded-[16px] text-[15px] font-medium focus:outline-none focus:border-primary transition-colors shadow-sm"
            />
            <button 
              type="submit"
              disabled={!query.trim() || loading}
              className="absolute right-3 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              <Send size={18} className="ml-1" />
            </button>
          </form>
          <div className="flex justify-center gap-4 mt-3">
            <button onClick={() => setQuery("Analyze my sales pipeline")} className="text-[12px] font-bold text-text-muted hover:text-primary transition-colors">"Analyze my sales pipeline"</button>
            <button onClick={() => setQuery("What are my active campaigns?")} className="text-[12px] font-bold text-text-muted hover:text-primary transition-colors">"What are my active campaigns?"</button>
          </div>
        </div>
      </div>
    </div>
  );
}