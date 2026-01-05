
import React, { useEffect, useRef, useState } from 'react';
import { SpaceStation } from '../types';
import { GROUND_STATIONS } from '../constants';

interface OrbitalMapProps {
  stations: SpaceStation[];
  activeStationId: string | null;
  onStationSelect: (id: string) => void;
}

const OrbitalMap: React.FC<OrbitalMapProps> = ({ stations, activeStationId, onStationSelect }) => {
  const [offsets, setOffsets] = useState<Record<string, number>>({});
  const [jitter, setJitter] = useState({ x: 0, y: 0 });
  const [terminatorPos, setTerminatorPos] = useState(45);
  const [showDebris, setShowDebris] = useState(false);
  const requestRef = useRef<number | undefined>(undefined);

  const [debrisParticles] = useState(() => 
    Array.from({ length: 40 }, () => ({
      x: Math.random() * 100,
      y: 20 + Math.random() * 60,
      size: 0.1 + Math.random() * 0.3,
      speed: 0.005 + Math.random() * 0.02
    }))
  );

  const groundSites = GROUND_STATIONS.map((gs) => ({
    ...gs,
    x: gs.id === 'g1' ? 15 : gs.id === 'g2' ? 48 : 85,
    y: gs.id === 'g1' ? 45 : gs.id === 'g2' ? 38 : 75,
  }));

  useEffect(() => {
    const animate = () => {
      setOffsets(prev => {
        const next: Record<string, number> = {};
        stations.forEach(s => {
          const speedFactor = s.id === 'iss' ? 0.012 : s.id === 'tiangong' ? 0.015 : 0.01;
          next[s.id] = ((prev[s.id] || 0) + speedFactor) % 100;
        });
        return next;
      });
      setJitter({
        x: (Math.random() - 0.5) * 0.1,
        y: (Math.random() - 0.5) * 0.1
      });
      setTerminatorPos(prev => (prev + 0.004) % 100);
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [stations]);

  const getStationPos = (id: string, index: number) => {
    const x = offsets[id] || 0;
    const startY = 35 + (index * 12);
    const amplitude = 32;
    const frequency = 0.062;
    const phase = id === 'iss' ? 0 : id === 'tiangong' ? Math.PI : Math.PI / 1.5;
    const y = startY + amplitude * Math.sin(frequency * (x * 1.0) + phase);
    return { x, y };
  };

  const activeIndex = stations.findIndex(s => s.id === activeStationId);
  const activePos = activeStationId ? getStationPos(activeStationId, activeIndex) : null;
  
  let nearestGroundIdx = -1;
  if (activePos) {
    let minDist = 1000;
    groundSites.forEach((gs, i) => {
      const dx = Math.abs(gs.x - activePos.x);
      const wrappedDx = Math.min(dx, 100 - dx);
      const dy = Math.abs(gs.y - activePos.y);
      const d = Math.sqrt(wrappedDx * wrappedDx + dy * dy);
      if (d < minDist) {
        minDist = d;
        nearestGroundIdx = i;
      }
    });
  }

  return (
    <div className="relative w-full h-full bg-[#020408] overflow-hidden border border-blue-900/40 rounded-2xl shadow-[inset_0_0_120px_rgba(0,0,0,1)]">
      <div className="scanline"></div>
      
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(1px_1px_at_20px_30px,white,transparent)] bg-[size:100px_100px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(1.5px_1.5px_at_50px_70px,white,transparent)] bg-[size:150px_150px] animate-pulse"></div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg" 
          alt="Map"
          className="w-full h-full object-cover invert"
        />
      </div>

      <div 
        className="absolute inset-0 pointer-events-none mix-blend-multiply"
        style={{ 
          background: `linear-gradient(to right, transparent ${terminatorPos - 12}%, rgba(0, 5, 20, 0.85) ${terminatorPos}%, rgba(0, 2, 10, 0.95) ${terminatorPos + 10}%, rgba(0, 5, 20, 0.85) ${terminatorPos + 20}%, transparent ${terminatorPos + 32}%)`,
        }}
      />

      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        {showDebris && debrisParticles.map((p, i) => (
          <circle 
            key={`debris-${i}`} 
            cx={(p.x + (offsets['iss'] || 0) * p.speed * 15) % 100} 
            cy={p.y} 
            r={p.size} 
            fill="rgba(239, 68, 68, 0.3)" 
          />
        ))}

        {activePos && nearestGroundIdx !== -1 && (
          <g className="animate-[pulse_1.5s_infinite]">
            <line 
              x1={groundSites[nearestGroundIdx].x} 
              y1={groundSites[nearestGroundIdx].y} 
              x2={activePos.x} 
              y2={activePos.y} 
              stroke="rgba(59, 130, 246, 0.5)" 
              strokeWidth="0.25" 
              strokeDasharray="1,1"
            />
            <circle cx={groundSites[nearestGroundIdx].x} cy={groundSites[nearestGroundIdx].y} r="0.6" fill="rgba(59,130,246,0.8)" />
          </g>
        )}

        {stations.map((s, i) => {
          const isActive = activeStationId === s.id;
          const startY = 35 + (i * 12);
          const points = [];
          const phase = s.id === 'iss' ? 0 : s.id === 'tiangong' ? Math.PI : Math.PI / 1.5;
          for (let x = 0; x <= 100; x += 2) {
            const y = startY + 32 * Math.sin(0.062 * x + phase);
            points.push(`${x},${y}`);
          }
          return (
            <path
              key={`path-${s.id}`}
              d={`M ${points.join(' L ')}`}
              fill="none"
              stroke={isActive ? "rgba(59, 130, 246, 0.4)" : "rgba(255, 255, 255, 0.03)"}
              strokeWidth={isActive ? "0.6" : "0.3"}
              className="transition-all duration-700"
            />
          );
        })}
      </svg>

      {stations.map((station, index) => {
        const { x, y } = getStationPos(station.id, index);
        const isActive = activeStationId === station.id;
        const inDarkness = ((x >= terminatorPos && x <= (terminatorPos + 50) % 100) || 
                          (terminatorPos > 50 && (x >= terminatorPos || x <= (terminatorPos + 50) % 100)));
        return (
          <div 
            key={station.id}
            className="absolute cursor-pointer transition-all duration-500 z-30"
            style={{ left: `${x}%`, top: `${y}%`, transform: `translate(-50%, -50%) translate(${isActive ? jitter.x : 0}px, ${isActive ? jitter.y : 0}px)` }}
            onClick={() => onStationSelect(station.id)}
          >
            <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all duration-700 ${isActive ? 'scale-110 shadow-[0_0_20px_rgba(59,130,246,0.8)] border-blue-400 bg-blue-600/20' : 'scale-100 border-white/10 bg-black/40'}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-blue-400' : 'bg-slate-600'}`}></div>
            </div>
            {isActive && (
              <div className="absolute top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/90 border border-blue-900/50 text-[7px] font-mono whitespace-nowrap rounded backdrop-blur-md">
                <span className="text-blue-400 font-bold uppercase tracking-widest">{station.name}</span>
              </div>
            )}
          </div>
        );
      })}

      <div className="absolute bottom-6 right-6 flex flex-col gap-2">
         <button 
           onClick={() => setShowDebris(!showDebris)}
           className={`px-3 py-1.5 rounded border text-[8px] font-mono transition-all tracking-[0.2em] uppercase ${showDebris ? 'bg-red-500/20 text-red-400 border-red-500/40 shadow-[0_0_10px_rgba(239,68,68,0.2)]' : 'bg-black/60 text-slate-500 border-white/5 hover:border-blue-500/40'}`}
         >
           KESSLER_DEBRIS: {showDebris ? 'ON' : 'OFF'}
         </button>
      </div>

      <div className="absolute top-6 left-6 flex flex-col gap-1 pointer-events-none select-none">
        <span className="text-[10px] font-black font-mono text-white/20 tracking-[0.4em] uppercase">Tactical_Grid_Overlay</span>
        <span className="text-[7px] font-mono text-slate-800 uppercase tracking-widest">WGS84 // EPOCH_J2026.0</span>
      </div>

      <div className="absolute top-6 right-6 flex flex-col gap-2">
        <div className="bg-black/80 backdrop-blur-xl border border-white/5 p-3 rounded-xl text-[8px] font-mono text-slate-500 flex flex-col gap-2 shadow-2xl min-w-[120px]">
           <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-blue-400/80">
                <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
                <span>UPLINK</span>
              </div>
              <span className="text-green-500 font-bold">LOCK</span>
           </div>
           {activeStationId && nearestGroundIdx !== -1 && (
             <div className="flex items-center justify-between gap-4 border-t border-white/5 pt-2">
                <span className="text-slate-600 uppercase">Site</span>
                <span className="text-blue-400 font-bold uppercase">{groundSites[nearestGroundIdx].location.split(',')[0]}</span>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default OrbitalMap;
