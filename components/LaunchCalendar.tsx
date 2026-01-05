
import React, { useState, useEffect } from 'react';
import { UPCOMING_LAUNCHES } from '../constants';

const HazardMap: React.FC<{ site: 'KSC' | 'BOCA_CHICA' | 'OTHER' }> = ({ site }) => {
  if (site === 'OTHER') return null;

  return (
    <div className="mt-4 relative h-32 w-full bg-slate-950 rounded-lg border border-red-500/20 overflow-hidden group/map">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)]"></div>
        <div className="w-full h-full bg-[size:10px_10px] bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)]"></div>
      </div>
      
      {/* Visual Hazard Zones */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 40">
        {site === 'KSC' ? (
          <g>
            {/* Coastline approx for KSC */}
            <path d="M 10,0 Q 15,20 12,40" fill="none" stroke="rgba(59,130,246,0.2)" strokeWidth="0.5" />
            <circle cx="12" cy="20" r="1.5" fill="#3b82f6" />
            {/* Airspace corridor */}
            <path 
              d="M 12,20 L 90,5 L 95,25 L 12,20" 
              fill="rgba(239, 68, 68, 0.15)" 
              stroke="rgba(239, 68, 68, 0.4)" 
              strokeWidth="0.2"
              className="animate-pulse"
            />
            <text x="40" y="15" className="text-[3px] fill-red-500/60 font-mono font-bold uppercase tracking-tighter">NOTAM_ZONE_A</text>
            <text x="40" y="28" className="text-[3px] fill-amber-500/60 font-mono font-bold uppercase tracking-tighter">MARITIME_KEEP_OUT</text>
          </g>
        ) : (
          <g>
            {/* Coastline approx for Boca Chica */}
            <path d="M 5,0 L 5,40" fill="none" stroke="rgba(59,130,246,0.2)" strokeWidth="0.5" />
            <circle cx="5" cy="30" r="1.5" fill="#3b82f6" />
            {/* Expansion for Starship corridor */}
            <path 
              d="M 5,30 L 80,10 L 85,35 L 5,30" 
              fill="rgba(239, 68, 68, 0.15)" 
              stroke="rgba(239, 68, 68, 0.4)" 
              strokeWidth="0.2"
              className="animate-pulse"
            />
            <text x="30" y="20" className="text-[3px] fill-red-500/60 font-mono font-bold uppercase tracking-tighter">STARBASE_RESTRICTED_AIRSPACE</text>
          </g>
        )}
      </svg>
      
      <div className="absolute top-2 left-2 flex flex-col gap-0.5 pointer-events-none">
        <span className="text-[7px] font-black text-red-500 tracking-widest uppercase glow-text-red">Hazard_Overlay_Active</span>
        <span className="text-[5px] text-slate-600 font-mono uppercase">Reference: NOTAM-2026-X1</span>
      </div>
    </div>
  );
};

const LaunchCalendar: React.FC = () => {
  const [countdown, setCountdown] = useState("");
  const [showHazards, setShowHazards] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const nextLaunchDate = new Date(UPCOMING_LAUNCHES[0].date).getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = nextLaunchDate - now;
      
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setCountdown(`T-MINUS ${days}d ${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const toggleHazards = (id: string) => {
    setShowHazards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getSiteType = (pad: string) => {
    if (pad.includes('KSC') || pad.includes('Kennedy')) return 'KSC';
    if (pad.includes('Boca Chica') || pad.includes('Starbase')) return 'BOCA_CHICA';
    return 'OTHER';
  };

  return (
    <div className="flex flex-col gap-4 h-full overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-[10px] font-black font-mono text-blue-400 tracking-[0.3em] uppercase">Expedition Logistics</h3>
        <div className="text-[9px] font-mono text-amber-500 animate-pulse font-bold">{countdown}</div>
      </div>

      <div className="space-y-4">
        {UPCOMING_LAUNCHES.map((launch, idx) => {
          const site = getSiteType(launch.pad);
          const isHazardOpen = showHazards[launch.id] || (idx === 0 && site !== 'OTHER');

          return (
            <div key={launch.id} className={`group relative p-4 bg-slate-900/40 rounded-xl border transition-all ${idx === 0 ? 'border-amber-500/30' : 'border-blue-900/20'}`}>
              <div className="flex justify-between items-start mb-2">
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 rounded-lg bg-black flex flex-col items-center justify-center border border-slate-800">
                    <span className="text-[7px] text-slate-500 uppercase font-mono">{launch.date.split('-')[1]}</span>
                    <span className="text-base font-black leading-none text-white">{launch.date.split('-')[2].substring(0,2)}</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white tracking-tight">{launch.mission.toUpperCase()}</div>
                    <div className="text-[9px] text-slate-500 font-mono mt-0.5">
                      {launch.provider} // {launch.vehicle}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className={`text-[8px] font-black px-2 py-0.5 rounded border 
                    ${launch.status === 'Live' ? 'bg-red-500/20 text-red-400 border-red-500/50 animate-pulse' : 'bg-slate-800/50 text-slate-500 border-slate-700'}
                  `}>
                    {launch.status.toUpperCase()}
                  </div>
                  {site !== 'OTHER' && (
                    <button 
                      onClick={() => toggleHazards(launch.id)}
                      className={`text-[7px] font-mono tracking-tighter px-1 rounded transition-colors ${isHazardOpen ? 'text-red-400 bg-red-400/10' : 'text-slate-600 hover:text-red-400'}`}
                    >
                      [ HAZARD_HUD ]
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-[7px] text-slate-600 uppercase">Target Orbit</span>
                  <span className="text-[9px] text-blue-400 font-bold">LEO / 51.6° INC</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[7px] text-slate-600 uppercase">Launch Pad</span>
                  <span className="text-[9px] text-slate-400 font-bold">{launch.pad}</span>
                </div>
              </div>

              {isHazardOpen && site !== 'OTHER' && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <HazardMap site={site as any} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-2 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
        <div className="flex items-center gap-2 mb-1.5 text-amber-500">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span className="text-[9px] font-black uppercase tracking-widest">Acoustic Warning</span>
        </div>
        <p className="text-[10px] text-amber-500/60 leading-tight">
          Sonic booms expected near LZ-1 at T+08:45. Residents in KSC corridor should prepare for structural rattling.
        </p>
      </div>
    </div>
  );
};

export default LaunchCalendar;
