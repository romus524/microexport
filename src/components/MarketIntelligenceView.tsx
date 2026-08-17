import { Target, Search, CheckCircle2, ChevronRight, Activity, LineChart, PieChart } from 'lucide-react';
import { useAppContext } from '../store/AppContext';
import { useState } from 'react';

export function MarketIntelligenceView() {
  const [query, setQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const handleAnalyze = () => {
    if (!query) return;
    setIsAnalyzing(true);
    // Simulate AI analysis delay
    setTimeout(() => {
      setAnalysis({
        marketSize: '$12.4B',
        growth: '+8.4% YoY',
        competitors: ['StreetStyle Inc', 'UrbanCo', 'NextWave Fashion'],
        insights: [
          'Demand for sustainable materials in streetwear is up 42%.',
          'Competitor "UrbanCo" recently raised prices by 15% across their hoodie line.',
          'Gen-Z consumers are heavily favoring limited-edition drops over continuous inventory.'
        ],
        recommendation: 'Launch a limited-edition sustainable hoodie drop to capture emerging demand and undercut UrbanCo\'s recent price hikes.'
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="flex-1 p-6 md:p-10 max-w-[1600px] mx-auto w-full pb-32">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-6 mt-4 sm:mt-0">
        <div>
          <h2 className="font-body text-[32px] text-text-main font-extrabold tracking-tight">Market Intelligence</h2>
          <p className="font-body text-[16px] text-text-muted font-medium mt-1">AI-powered insights, competitor tracking, and industry trends.</p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-[24px] p-6 card-shadow mb-8">
        <h3 className="font-body text-[18px] font-extrabold text-text-main mb-4">Run Market Analysis</h3>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Sustainable urban streetwear market in North America..." 
              className="w-full pl-12 pr-4 py-3.5 bg-surface-secondary border border-border rounded-[16px] text-[15px] font-medium focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <button 
            onClick={handleAnalyze}
            disabled={isAnalyzing || !query}
            className="flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-white rounded-[16px] font-bold text-[15px] hover:bg-blue-700 transition-colors disabled:opacity-70 whitespace-nowrap"
          >
            {isAnalyzing ? <Activity className="animate-spin" size={20} /> : <Target size={20} />}
            {isAnalyzing ? 'Analyzing...' : 'Analyze Market'}
          </button>
        </div>
      </div>

      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-surface border border-border rounded-[24px] p-6 card-shadow">
              <h3 className="font-body text-[18px] font-extrabold text-text-main mb-4">Key Insights</h3>
              <ul className="space-y-4">
                {analysis.insights.map((insight: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-success mt-0.5 flex-shrink-0" />
                    <p className="text-[15px] text-text-main font-medium">{insight}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary-light border border-primary/20 rounded-[24px] p-6">
              <h3 className="font-body text-[18px] font-extrabold text-primary mb-3">AI Strategic Recommendation</h3>
              <p className="text-[16px] text-text-main font-bold leading-relaxed">{analysis.recommendation}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-surface border border-border rounded-[24px] p-6 card-shadow flex flex-col gap-4">
              <div>
                <p className="text-[13px] font-bold text-text-muted mb-1">Estimated Market Size</p>
                <h4 className="text-[28px] font-extrabold text-text-main flex items-center gap-3">
                  {analysis.marketSize}
                  <span className="text-[14px] font-bold px-2 py-1 rounded-md bg-success-light text-success">{analysis.growth}</span>
                </h4>
              </div>
              <div className="h-px w-full bg-border"></div>
              <div>
                <p className="text-[13px] font-bold text-text-muted mb-3">Top Competitors Tracker</p>
                <div className="space-y-2">
                  {analysis.competitors.map((c: string, i: number) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-[12px] bg-surface-secondary">
                      <span className="font-bold text-[14px] text-text-main">{c}</span>
                      <ChevronRight size={16} className="text-text-muted" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {!analysis && !isAnalyzing && (
        <div className="bg-surface border border-border rounded-[24px] p-12 card-shadow flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-surface-secondary flex items-center justify-center text-text-muted mb-4">
            <Target size={28} />
          </div>
          <h3 className="text-[20px] font-extrabold text-text-main tracking-tight">Ready to Analyze</h3>
          <p className="text-[15px] text-text-muted font-medium max-w-md mt-2">Enter an industry, product, or market query above to generate a comprehensive AI intelligence report.</p>
        </div>
      )}
    </div>
  );
}