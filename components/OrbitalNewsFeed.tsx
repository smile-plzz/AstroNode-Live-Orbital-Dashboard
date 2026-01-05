
import React, { useEffect, useState } from 'react';
import { getOrbitalNewsFeed, NewsItem } from '../services/newsService';

const OrbitalNewsFeed: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNews = async () => {
    setLoading(true);
    const data = await getOrbitalNewsFeed();
    setNews(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
    const interval = setInterval(fetchNews, 60000 * 5); // Refresh every 5 mins
    return () => clearInterval(interval);
  }, []);

  const getCategoryStyle = (cat: string) => {
    switch (cat) {
      case 'ALERT': return 'text-red-400 bg-red-400/10 border-red-500/30';
      case 'COMMERCIAL': return 'text-purple-400 bg-purple-400/10 border-purple-500/30';
      case 'SCIENCE': return 'text-cyan-400 bg-cyan-400/10 border-cyan-500/30';
      default: return 'text-blue-400 bg-blue-400/10 border-blue-500/30';
    }
  };

  return (
    <div className="h-full bg-slate-900/30 rounded-2xl border border-blue-900/20 p-5 flex flex-col overflow-hidden transition-all hover:bg-slate-900/50 group">
      <div className="flex justify-between items-center mb-4">
        <span className="text-[10px] font-mono text-blue-400 uppercase tracking-[0.2em] font-bold flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
          Orbital Intelligence
        </span>
        <button 
          onClick={fetchNews}
          className="text-[8px] font-mono text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-widest flex items-center gap-1"
        >
          <svg className={`w-2.5 h-2.5 ${loading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Sync
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar">
        {loading && news.length === 0 ? (
          <div className="flex flex-col gap-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-8 bg-white/5 animate-pulse rounded border border-white/5"></div>
            ))}
          </div>
        ) : (
          news.map((item, i) => (
            <div 
              key={i} 
              className="group/item flex flex-col gap-1.5 border-l-2 border-transparent hover:border-blue-500/50 pl-3 transition-all cursor-default"
            >
              <div className="flex items-center gap-2">
                <span className={`text-[7px] font-black px-1.5 py-0.5 rounded border ${getCategoryStyle(item.category)}`}>
                  {item.category}
                </span>
                <span className="text-[8px] text-slate-600 font-mono">{item.timestamp}</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono leading-tight group-hover/item:text-slate-200 transition-colors">
                {item.sourceUrl ? (
                  <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 underline decoration-blue-500/20 underline-offset-2">
                    {item.headline}
                  </a>
                ) : (
                  item.headline
                )}
              </p>
            </div>
          ))
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[8px] font-mono text-slate-600 uppercase tracking-widest">
        <span className="flex items-center gap-2">
           <svg className="w-2 h-2 text-green-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>
           Neural_Link_7
        </span>
        <span className="text-[7px] opacity-50">GEMINI_SECURE_EXT // Grounded</span>
      </div>
    </div>
  );
};

export default OrbitalNewsFeed;
