
import React, { useEffect, useState } from 'react';
import { getSolarTelemetry } from '../services/astronomyService';

const SolarWeatherStation: React.FC = () => {
  const [data, setData] = useState<string>("Uplinking...");
  const [kpIndex, setKpIndex] = useState(2);

  useEffect(() => {
    getSolarTelemetry().then(res => {
      setData(res);
      // Rough parse of KP from AI text
      const match = res.match(/KP:?\s*(\d)/i);
      if (match) setKpIndex(parseInt(match[1]));
    });
  }, []);

  return (
    <div className="bg-slate-950/40 border border-amber-900/20 rounded-xl p-4 flex flex-col h-full group hover:bg-slate-900/50 transition-all">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-[10px] font-mono text-amber-500/80 uppercase tracking-[0.2em] font-bold">Space Weather Station</h3>
        <div className={`w-2 h-2 rounded-full ${kpIndex > 4 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
      </div>
      
      <div className="flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-2 gap-4 mb-3">
           <div>
             <div className="text-[8px] text-slate-500 uppercase mb-1">Planetary K-Index</div>
             <div className="flex items-end gap-1">
               <span className="text-lg font-bold text-white">{kpIndex}</span>
               <span className={`text-[8px] ${kpIndex > 4 ? 'text-red-400' : 'text-slate-600'}`}>/ 9 G1</span>
             </div>
           </div>
           <div>
             <div className="text-[8px] text-slate-500 uppercase mb-1">Radiation Env</div>
             <div className="text-sm font-bold text-blue-400">NOMINAL</div>
           </div>
        </div>
        
        <p className="text-[9px] text-slate-400 leading-tight italic font-mono border-l border-amber-500/20 pl-2">
          {data}
        </p>
      </div>
      
      <div className="mt-2 h-1 bg-slate-900 rounded-full overflow-hidden">
        <div className="h-full bg-amber-500/40 w-full animate-[pulse_3s_infinite]"></div>
      </div>
    </div>
  );
};

export default SolarWeatherStation;
