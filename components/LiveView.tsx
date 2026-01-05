
import React from 'react';
import { SpaceStation } from '../types';

interface LiveViewProps {
  station: SpaceStation;
}

const LiveView: React.FC<LiveViewProps> = ({ station }) => {
  return (
    <div className="w-full h-full bg-black relative flex flex-col items-center justify-center">
      {/* Background Sim */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" 
          alt="Earth view"
          className="w-full h-full object-cover animate-[pulse_10s_infinite] scale-110"
        />
        <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>

      {/* HUD Layers */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between p-12 pointer-events-none font-mono">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <div className="text-[10px] text-blue-400 bg-blue-900/30 px-2 py-0.5 rounded-sm inline-block">CAM_01_EXT_HULL</div>
            <div className="text-xl font-bold text-white tracking-widest">{station.name.toUpperCase()}</div>
            <div className="text-[10px] text-slate-400">{new Date().toISOString()}</div>
          </div>
          <div className="text-right">
             <div className="text-[10px] text-slate-400">LAT: 52.5200° N</div>
             <div className="text-[10px] text-slate-400">LON: 13.4050° E</div>
             <div className="text-[10px] text-green-400 mt-2">LINK: NOMINAL</div>
          </div>
        </div>

        {/* Center Target */}
        <div className="flex-1 flex items-center justify-center opacity-30">
          <div className="w-64 h-64 border border-white/20 relative rounded-full">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10"></div>
            <div className="absolute left-1/2 top-0 h-full w-[1px] bg-white/10"></div>
          </div>
        </div>

        <div className="flex justify-between items-end">
          <div className="flex gap-8">
            <div>
              <div className="text-[8px] text-slate-500 mb-1">PITCH</div>
              <div className="text-sm text-white font-bold">+12.4°</div>
            </div>
            <div>
              <div className="text-[8px] text-slate-500 mb-1">YAW</div>
              <div className="text-sm text-white font-bold">-02.1°</div>
            </div>
            <div>
              <div className="text-[8px] text-slate-500 mb-1">ROLL</div>
              <div className="text-sm text-white font-bold">0.0°</div>
            </div>
          </div>
          
          <div className="flex items-end gap-2 text-red-500 animate-pulse">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-xs font-bold tracking-widest uppercase">REC • LIVE STREAM</span>
          </div>
        </div>
      </div>

      <div className="scanline"></div>
    </div>
  );
};

export default LiveView;
