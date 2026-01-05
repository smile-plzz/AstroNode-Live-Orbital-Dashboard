
import React, { useState, useEffect } from 'react';
import { SpaceStation } from '../types';

interface StationWalkthroughProps {
  station: SpaceStation;
}

const StationWalkthrough: React.FC<StationWalkthroughProps> = ({ station }) => {
  const [isXray, setIsXray] = useState(true);
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [liveData, setLiveData] = useState({
    alt: station.altitude,
    vel: station.velocity,
    o2: 98.4,
    power: 92.1,
    pressure: 101.3
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => ({
        alt: +(prev.alt + (Math.random() - 0.5) * 0.01).toFixed(2),
        vel: +(prev.vel + (Math.random() - 0.5) * 0.001).toFixed(3),
        o2: +(98 + Math.random() * 0.5).toFixed(1),
        power: +(91 + Math.random() * 2).toFixed(1),
        pressure: +(101.2 + Math.random() * 0.2).toFixed(1)
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, [station]);

  const handleModuleClick = (mod: string) => {
    if (selectedModule === mod) {
      setIsZoomed(true);
    } else {
      setSelectedModule(mod);
      setIsZoomed(false);
    }
  };

  return (
    <div className="w-full h-full bg-[#020408] relative overflow-hidden font-mono select-none flex flex-col items-center justify-center">
      {/* HUD Background */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:30px_30px]"></div>
      
      {/* Floating Telemetry HUD */}
      <div className="absolute top-8 left-8 z-30 flex flex-col gap-4 pointer-events-none md:pointer-events-auto">
        <div className="bg-slate-950/60 backdrop-blur-xl border border-blue-500/30 p-5 rounded-xl w-72 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <div className="text-[9px] text-blue-400/80 mb-3 uppercase tracking-[0.3em] font-bold border-b border-blue-500/20 pb-2">Diagnostic HUD // Link Active</div>
          <div className="space-y-4">
            <div className="flex justify-between items-end border-b border-white/5 pb-1">
              <span className="text-[9px] text-slate-500 uppercase">Mean Altitude</span>
              <span className="text-xl font-bold text-blue-400 tabular-nums">{liveData.alt} <span className="text-[10px] font-normal text-slate-600">KM</span></span>
            </div>
            <div className="flex justify-between items-end border-b border-white/5 pb-1">
              <span className="text-[9px] text-slate-500 uppercase">Orbital Vel</span>
              <span className="text-xl font-bold text-blue-400 tabular-nums">{liveData.vel} <span className="text-[10px] font-normal text-slate-600">KM/S</span></span>
            </div>
            <div className="flex justify-between items-end border-b border-white/5 pb-1">
              <span className="text-[9px] text-slate-500 uppercase">Internal Press</span>
              <span className="text-xl font-bold text-green-500 tabular-nums">{liveData.pressure} <span className="text-[10px] font-normal text-slate-600">KPA</span></span>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div>
                <div className="text-[8px] text-slate-500 mb-1 uppercase tracking-tighter">O2 Recovery</div>
                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 transition-all duration-1000 shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{ width: `${liveData.o2}%` }}></div>
                </div>
              </div>
              <div>
                <div className="text-[8px] text-slate-500 mb-1 uppercase tracking-tighter">Solar Generation</div>
                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 transition-all duration-1000 shadow-[0_0_10px_rgba(245,158,11,0.5)]" style={{ width: `${liveData.power}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => setIsXray(!isXray)}
            className={`flex-1 px-4 py-3 rounded-lg border font-bold text-[10px] tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${isXray ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-900/40' : 'bg-slate-900 text-blue-400 border-blue-900/50 hover:border-blue-500'}`}
          >
            {isXray ? 'X-RAY: ENABLED' : 'X-RAY: DISABLED'}
          </button>
          {isZoomed && (
            <button 
              onClick={() => setIsZoomed(false)}
              className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg border border-slate-600 font-bold text-[10px] flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              EXIT ZOOM
            </button>
          )}
        </div>
      </div>

      {/* Simulation Viewport */}
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Schematic Layout */}
        <div className={`relative transition-all duration-1000 ease-in-out ${isZoomed ? 'opacity-0 scale-150 pointer-events-none' : 'opacity-100 scale-100'}`}>
          <svg width="900" height="400" viewBox="0 0 900 400" className="filter drop-shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            {/* Structural Outline */}
            <path 
              d="M150 150 L750 150 L750 250 L150 250 Z" 
              fill={isXray ? "transparent" : "rgba(15, 23, 42, 0.9)"}
              stroke={isXray ? "rgba(59, 130, 246, 0.2)" : "rgba(100, 116, 139, 1)"}
              strokeWidth="2"
              className="transition-all duration-700"
            />

            {/* Modules Visualization */}
            {station.modules.map((mod, i) => {
              const width = 110;
              const x = 200 + (i * 130);
              const y = 165;
              const active = selectedModule === mod;
              
              return (
                <g key={mod} className="cursor-pointer group" onClick={() => handleModuleClick(mod)}>
                  <rect 
                    x={x} y={y} width={width} height="70" 
                    rx="6"
                    fill={isXray ? (active ? "rgba(59, 130, 246, 0.2)" : "rgba(59, 130, 246, 0.05)") : "transparent"}
                    stroke={isXray ? (active ? "#60a5fa" : "rgba(59, 130, 246, 0.4)") : "transparent"}
                    strokeWidth={active ? "2" : "1"}
                    className="transition-all duration-300 group-hover:stroke-blue-400"
                  />
                  {isXray && (
                    <text 
                      x={x + width/2} y={y + 105} 
                      textAnchor="middle" 
                      className={`text-[10px] font-bold tracking-[0.2em] transition-colors fill-current ${active ? 'fill-blue-400' : 'fill-slate-700 group-hover:fill-slate-500'}`}
                    >
                      {mod.toUpperCase()}
                    </text>
                  )}
                  {active && !isZoomed && (
                    <circle cx={x + width/2} cy={y + 35} r="3" className="fill-blue-500 animate-pulse" />
                  )}
                </g>
              );
            })}

            {/* Arrays */}
            <g className={`${isXray ? 'opacity-30' : 'opacity-100'} transition-opacity duration-700`}>
              <path d="M100 100 L100 300 M50 100 L150 100 M50 150 L150 150 M50 200 L150 200 M50 250 L150 250 M50 300 L150 300" stroke="#fbbf24" strokeWidth="1" />
              <path d="M800 100 L800 300 M750 100 L850 100 M750 150 L850 150 M750 200 L850 200 M750 250 L850 250 M750 300 L850 300" stroke="#fbbf24" strokeWidth="1" />
            </g>
          </svg>
        </div>

        {/* Detailed Interior View */}
        {isZoomed && selectedModule && (
          <div className="absolute inset-0 flex items-center justify-center p-16 animate-in zoom-in-90 duration-700 ease-out">
            <div className="relative w-full max-w-5xl aspect-video bg-slate-950 border border-blue-500/30 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-3xl">
              <div className="absolute top-6 left-8 flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                 <div className="text-[11px] text-blue-400 font-bold uppercase tracking-[0.4em]">Section: {selectedModule} // Internal View</div>
              </div>
              
              <div className="absolute inset-0 p-16 grid grid-cols-4 gap-12">
                <div className="border border-blue-500/10 bg-black/40 rounded-2xl p-6 flex flex-col group hover:border-blue-400/30 transition-all">
                  <div className="text-[9px] text-slate-500 uppercase tracking-widest mb-4">Rack_Alpha_Primary</div>
                  <div className="flex-1 space-y-3">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="h-3 bg-blue-900/10 rounded flex items-center justify-between px-2 group-hover:bg-blue-500/5">
                        <div className="w-1.5 h-1.5 bg-blue-400/40 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.15}s` }}></div>
                        <div className="w-12 h-1 bg-slate-800 rounded-full"></div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-[9px] font-bold text-blue-500/50">DATA_BUS_NOMINAL</div>
                </div>

                <div className="col-span-2 border border-blue-500/20 bg-blue-900/5 rounded-[40px] flex flex-col items-center justify-center relative shadow-[inset_0_0_80px_rgba(59,130,246,0.05)]">
                   <div className="w-72 h-72 border-2 border-blue-900/30 rounded-full flex items-center justify-center relative">
                      <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_30s_linear_infinite]"></div>
                      <div className="w-60 h-60 border border-blue-400/10 rounded-full flex flex-col items-center justify-center gap-4">
                         <div className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.3em]">Hatch_Status</div>
                         <div className="w-20 h-20 border-2 border-blue-500/40 rotate-45 flex items-center justify-center">
                            <div className="w-2 h-24 bg-blue-500/20 absolute"></div>
                            <div className="w-24 h-2 bg-blue-500/20 absolute"></div>
                         </div>
                         <div className="text-sm font-bold text-green-500 uppercase tracking-widest">Atmosphere Stable</div>
                      </div>
                   </div>
                   <div className="mt-10 text-center">
                     <div className="text-3xl font-black tracking-[0.4em] text-white mb-2">{selectedModule.toUpperCase()}</div>
                     <div className="text-[10px] text-blue-400 font-mono tracking-widest opacity-60">PRESSURIZED_HABITAT_CORE</div>
                   </div>
                </div>

                <div className="border border-blue-500/10 bg-black/40 rounded-2xl p-6 flex flex-col group hover:border-blue-400/30 transition-all">
                  <div className="text-[9px] text-slate-500 uppercase tracking-widest mb-6">Support_Systems</div>
                  <div className="space-y-6">
                    <div className="p-4 bg-slate-900/40 rounded-xl border border-blue-500/10">
                       <div className="text-[8px] text-slate-500 mb-2 uppercase">Air Recycle</div>
                       <div className="flex justify-between items-center">
                          <span className="text-sm font-bold text-blue-400">98.8%</span>
                          <div className="w-8 h-8 rounded-full border border-blue-500/20 flex items-center justify-center">
                             <div className="w-4 h-4 bg-blue-400/20 rounded-full animate-ping"></div>
                          </div>
                       </div>
                    </div>
                    <div className="p-4 bg-slate-900/40 rounded-xl border border-blue-500/10">
                       <div className="text-[8px] text-slate-500 mb-2 uppercase">Thermal Loop</div>
                       <div className="flex justify-between items-center">
                          <span className="text-sm font-bold text-amber-500">22.4 °C</span>
                          <div className="w-1.5 h-6 bg-slate-800 rounded-full overflow-hidden">
                             <div className="w-full h-1/2 bg-amber-500 absolute bottom-0"></div>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scanline CRT FX */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] [background-size:100%_3px,3px_100%]"></div>
            </div>
          </div>
        )}

        {/* Selected Module Brief (Sidebar Tooltip) */}
        {selectedModule && !isZoomed && (
          <div className="absolute top-1/2 right-24 -translate-y-1/2 bg-slate-950/90 backdrop-blur-3xl border border-blue-500/40 p-8 rounded-2xl w-80 shadow-[0_0_50px_rgba(0,0,0,0.8)] animate-in slide-in-from-right-8 duration-500">
            <div className="text-[9px] text-blue-400 font-bold mb-4 tracking-[0.3em] border-b border-white/5 pb-3 flex justify-between">
              <span>MODULE_SIG: {selectedModule.substring(0,3).toUpperCase()}-{Math.floor(Math.random() * 900 + 100)}</span>
              <span className="text-slate-600">v4.2.0</span>
            </div>
            <h4 className="text-3xl font-bold text-white mb-4 tracking-tighter">{selectedModule}</h4>
            <p className="text-[12px] text-slate-400 leading-relaxed mb-8 italic">
              "Primary command and control node for {station.name}. Critical for expedition success and orbital maintenance."
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
               <div className="p-3 bg-blue-900/5 rounded-xl border border-white/5">
                 <div className="text-[8px] text-slate-500 mb-1 uppercase tracking-widest">Dry Mass</div>
                 <div className="text-sm text-blue-400 font-bold tabular-nums">12,450 KG</div>
               </div>
               <div className="p-3 bg-blue-900/5 rounded-xl border border-white/5">
                 <div className="text-[8px] text-slate-500 mb-1 uppercase tracking-widest">Active Ops</div>
                 <div className="text-sm text-green-500 font-bold tabular-nums">100% NOM</div>
               </div>
            </div>
            <button 
              onClick={() => setIsZoomed(true)}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold tracking-[0.4em] rounded-xl transition-all shadow-xl shadow-blue-900/40 active:scale-[0.98] flex items-center justify-center gap-3"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
              ZOOM_TO_INTERIOR
            </button>
          </div>
        )}
      </div>

      {/* Footer Navigation Hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <div className="text-[10px] text-slate-600 uppercase tracking-[0.5em] font-bold flex items-center gap-6">
          <div className="w-12 h-[1px] bg-slate-800"></div>
          {isZoomed ? "Interactive Interior HUD Active" : "Click Module to Identify // Double Click to Zoom"}
          <div className="w-12 h-[1px] bg-slate-800"></div>
        </div>
      </div>
    </div>
  );
};

export default StationWalkthrough;
