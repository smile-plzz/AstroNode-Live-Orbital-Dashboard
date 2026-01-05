
import React from 'react';
import { GROUND_STATIONS } from '../constants';

const DeepSpacePanel: React.FC = () => {
  return (
    <div className="bg-slate-950/40 border border-emerald-900/20 rounded-xl p-4 flex flex-col h-full group hover:bg-slate-900/50 transition-all">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-[10px] font-mono text-emerald-400 uppercase tracking-[0.2em] font-bold">Ground Network (DSN)</h3>
        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
      </div>
      
      <div className="flex-1 space-y-3">
        {GROUND_STATIONS.map(station => (
          <div key={station.id} className="flex flex-col gap-1 group/s">
            <div className="flex justify-between text-[9px] font-mono">
              <span className="text-slate-400 uppercase tracking-tighter">{station.location}</span>
              <span className="text-emerald-500">{station.load}% LOAD</span>
            </div>
            <div className="flex gap-1 h-1.5">
              {[...Array(station.dishes)].map((_, i) => (
                <div 
                  key={i} 
                  className={`flex-1 rounded-sm ${i === 0 ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]' : 'bg-slate-800'}`}
                ></div>
              ))}
            </div>
            <div className="text-[8px] text-slate-600 italic">LINK: {station.activeLink}</div>
          </div>
        ))}
      </div>
      
      <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center text-[7px] font-mono text-slate-700">
         <span>BW_CAP: 400 Gbps</span>
         <span>X-BAND // Ka-BAND</span>
      </div>
    </div>
  );
};

export default DeepSpacePanel;
