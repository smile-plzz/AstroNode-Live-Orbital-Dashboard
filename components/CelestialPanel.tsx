
import React, { useEffect, useState } from 'react';
import { getCelestialAlmanac } from '../services/astronomyService';

const CelestialPanel: React.FC = () => {
  const [almanac, setAlmanac] = useState<string>("Analyzing constellations...");

  useEffect(() => {
    getCelestialAlmanac().then(setAlmanac);
  }, []);

  return (
    <div className="bg-slate-950/40 border border-purple-900/20 rounded-xl p-4 flex flex-col h-full hover:bg-slate-900/50 transition-all">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-[10px] font-mono text-purple-400/80 uppercase tracking-[0.2em] font-bold">Celestial Almanac</h3>
        <svg className="w-3 h-3 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      </div>
      
      <div className="flex-1 flex flex-col">
        <div className="flex items-center gap-4 mb-4">
           <div className="w-10 h-10 rounded-full border border-purple-500/20 flex items-center justify-center bg-purple-500/5">
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-slate-200 to-slate-800"></div>
           </div>
           <div>
             <div className="text-[8px] text-slate-500 uppercase">Moon Phase</div>
             <div className="text-xs font-bold text-white uppercase tracking-tighter">Waning Crescent</div>
           </div>
        </div>

        <div className="space-y-3">
          <div className="p-2 bg-black/20 rounded border border-white/5">
             <div className="text-[8px] text-purple-400 font-bold mb-1 uppercase">Stargazing Window</div>
             <p className="text-[10px] text-slate-400 leading-tight line-clamp-2">
               {almanac}
             </p>
          </div>
          <div className="flex justify-between text-[9px] font-mono text-slate-600">
             <span>NEXT PEAK: MAY 06</span>
             <span>ETA_AQ</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CelestialPanel;
