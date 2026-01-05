
import React, { useEffect, useState } from 'react';
import { SpaceStation } from '../types';
import { getMissionBriefing } from '../services/geminiService';

interface TelemetryPanelProps {
  station: SpaceStation;
  onOpenLiveView: () => void;
  onOpenDockingSim: () => void;
  onOpenWalkthrough: () => void;
}

const TelemetryPanel: React.FC<TelemetryPanelProps> = ({ station, onOpenLiveView, onOpenDockingSim, onOpenWalkthrough }) => {
  const [briefing, setBriefing] = useState<string>("Initializing secure link...");
  const [loading, setLoading] = useState(false);
  const [showTLE, setShowTLE] = useState(false);
  const [jitter, setJitter] = useState({ alt: 0, vel: 0 });

  useEffect(() => {
    setLoading(true);
    getMissionBriefing(station.name, station.crewCount, station.status)
      .then(res => {
        setBriefing(res);
        setLoading(false);
      });
  }, [station]);

  useEffect(() => {
    const interval = setInterval(() => {
      setJitter({
        alt: (Math.random() - 0.5) * 0.1,
        vel: (Math.random() - 0.5) * 0.002
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
      <section className="flex flex-col gap-1">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-black tracking-tight text-white glow-text-blue">{station.name}</h2>
          <span className={`px-2 py-0.5 rounded text-[9px] font-black border tracking-widest ${station.type === 'Commercial' ? 'bg-purple-500/10 text-purple-400 border-purple-500/40' : 'bg-blue-500/10 text-blue-400 border-blue-500/40'}`}>
            {station.type.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center gap-2">
           <div className="w-1.5 h-1.5 bg-blue-500/40 rounded-full"></div>
           <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">{station.owner}</p>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-950 p-4 rounded-xl border border-white/5">
          <div className="text-[9px] text-blue-400/60 font-mono mb-2">ALTITUDE</div>
          <div className="text-xl font-bold font-mono tracking-tighter tabular-nums text-white">
            {(station.altitude + jitter.alt).toFixed(2)} <span className="text-[10px] text-slate-600 font-normal">KM</span>
          </div>
        </div>
        <div className="bg-slate-950 p-4 rounded-xl border border-white/5">
          <div className="text-[9px] text-blue-400/60 font-mono mb-2">VELOCITY</div>
          <div className="text-xl font-bold font-mono tracking-tighter tabular-nums text-white">
            {(station.velocity + jitter.vel).toFixed(4)} <span className="text-[10px] text-slate-600 font-normal">KM/S</span>
          </div>
        </div>
      </div>

      <div className="relative group">
        <div 
          className="bg-slate-950 border border-blue-900/20 rounded-xl p-4 cursor-pointer hover:border-blue-500/40 transition-all"
          onClick={() => setShowTLE(!showTLE)}
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-[9px] font-black font-mono text-blue-400 tracking-[0.3em]">TLE_EPHEMERIS_DATA</h3>
            <span className="text-[8px] text-slate-500">{showTLE ? '[ HIDE ]' : '[ SHOW ]'}</span>
          </div>
          {showTLE ? (
            <div className="text-[10px] font-mono text-slate-500 leading-tight bg-black/40 p-3 rounded border border-white/5 animate-in fade-in slide-in-from-top-1 duration-300">
              <p>1 25544U 98067A   26144.57831414  .00016717  00000-0  10270-3 0  9993</p>
              <p>2 25544  51.6416  24.7126 0006703 130.5360 325.0288 15.50033100393043</p>
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/5 pt-2 text-[8px] text-blue-500/60 uppercase">
                <span>INC: 51.64°</span>
                <span>ECC: 0.00067</span>
                <span>RAAN: 24.71°</span>
                <span>ARG_P: 130.53°</span>
              </div>
            </div>
          ) : (
            <div className="text-[10px] text-slate-600 font-mono italic">Click to expand orbital element tracking...</div>
          )}
        </div>
      </div>

      <div className="bg-slate-950 p-5 rounded-xl border border-white/5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <h3 className="text-[9px] font-black font-mono text-blue-400 tracking-[0.3em]">FLIGHT_DIR // BRIEFING</h3>
        </div>
        <div className={`text-xs leading-relaxed text-slate-400 font-mono italic ${loading ? 'opacity-40 animate-pulse' : 'opacity-100'}`}>
          "{briefing}"
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3 pb-2">
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={onOpenLiveView}
            className="group flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-black text-[10px] tracking-widest transition-all active:scale-95 shadow-lg shadow-blue-900/20"
          >
            CAM_FEED
          </button>
          <button 
            onClick={onOpenWalkthrough}
            className="flex items-center justify-center gap-2 py-3.5 bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-slate-400 hover:text-white rounded-xl font-black text-[10px] tracking-widest transition-all active:scale-95"
          >
            STATION_HUB
          </button>
        </div>
        <button 
          onClick={onOpenDockingSim}
          className="group w-full py-4 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-xl font-black text-[9px] tracking-[0.4em] transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
        >
          <div className="w-1.5 h-1.5 rounded-full border border-blue-400 animate-spin"></div>
          INITIATE_DOCKING_PROTOCOL
        </button>
      </div>
    </div>
  );
};

export default TelemetryPanel;
