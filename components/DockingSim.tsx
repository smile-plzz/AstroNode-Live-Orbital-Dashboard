
import React, { useState, useEffect, useCallback } from 'react';

const DockingSim: React.FC = () => {
  const [pos, setPos] = useState({ x: 35, y: 35 });
  const [velocity, setVelocity] = useState({ x: 0.08, y: 0.08 });
  const [distance, setDistance] = useState(150.0);
  const [locked, setLocked] = useState(false);
  const [status, setStatus] = useState<'APPROACH' | 'LOCKED' | 'CRITICAL'>('APPROACH');

  const adjust = useCallback((axis: 'x' | 'y', amount: number) => {
    if (locked) return;
    setVelocity(prev => ({
      ...prev,
      [axis]: Math.min(Math.max(prev[axis] + amount, -0.5), 0.5)
    }));
  }, [locked]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': case 'w': adjust('y', -0.02); break;
        case 'ArrowDown': case 's': adjust('y', 0.02); break;
        case 'ArrowLeft': case 'a': adjust('x', -0.02); break;
        case 'ArrowRight': case 'd': adjust('x', 0.02); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [adjust]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (locked) return;

      setPos(prev => ({
        x: prev.x + velocity.x,
        y: prev.y + velocity.y
      }));

      setDistance(prev => {
        const next = prev - (Math.abs(velocity.x) + Math.abs(velocity.y)) * 0.1 - 0.02;
        return Math.max(0, next);
      });

      // Victory Condition: Near center with low distance and low relative velocity
      const errorX = Math.abs(pos.x - 50);
      const errorY = Math.abs(pos.y - 50);
      
      if (errorX < 1.5 && errorY < 1.5 && distance < 2) {
        setLocked(true);
        setStatus('LOCKED');
        setVelocity({ x: 0, y: 0 });
      } else if (errorX > 45 || errorY > 45) {
        setStatus('CRITICAL');
      } else {
        setStatus('APPROACH');
      }
    }, 40);

    return () => clearInterval(timer);
  }, [velocity, pos, distance, locked]);

  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center font-mono relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=2000')] bg-cover opacity-10 grayscale"></div>
      
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Alignment Grid */}
        <div className="absolute inset-0 pointer-events-none border border-blue-500/5">
           <div className="absolute top-1/2 w-full h-[1px] bg-blue-500/10"></div>
           <div className="absolute left-1/2 h-full w-[1px] bg-blue-500/10"></div>
        </div>

        {/* Target Ring */}
        <div className="w-64 h-64 border-2 border-blue-500/20 rounded-full flex items-center justify-center relative">
           <div className="w-16 h-16 border border-blue-400/30 rounded-full animate-pulse"></div>
           <div className="absolute w-1 h-32 bg-blue-500/20"></div>
           <div className="absolute w-32 h-1 bg-blue-500/20"></div>
           <div className="absolute -top-6 text-[10px] text-blue-500/50">STATION_DOCKING_PORT_Z1</div>
        </div>

        {/* User Reticle */}
        <div 
          className={`absolute w-40 h-40 border-2 transition-colors duration-300 flex items-center justify-center ${status === 'LOCKED' ? 'border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)]' : status === 'CRITICAL' ? 'border-red-500 animate-pulse' : 'border-blue-400/60 shadow-[0_0_20px_rgba(59,130,246,0.2)]'}`}
          style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: 'translate(-50%, -50%)' }}
        >
          <div className="absolute -top-8 left-0 text-[9px] font-bold text-blue-300 bg-black/50 px-2 py-0.5">DRAGON_GUIDANCE_SYSTEM</div>
          <div className="w-2 h-2 bg-white rounded-full"></div>
          {/* Alignment guides */}
          <div className="absolute top-0 w-full h-[1px] bg-white/20"></div>
          <div className="absolute left-0 h-full w-[1px] bg-white/20"></div>
        </div>

        {/* Telemetry Panel */}
        <div className="absolute bottom-12 left-12 grid grid-cols-2 gap-x-12 gap-y-6">
          <div>
            <div className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">X_Axis Vel</div>
            <div className={`text-xl font-bold ${Math.abs(velocity.x) > 0.3 ? 'text-red-400' : 'text-blue-400'}`}>{velocity.x.toFixed(3)} m/s</div>
          </div>
          <div>
            <div className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Y_Axis Vel</div>
            <div className={`text-xl font-bold ${Math.abs(velocity.y) > 0.3 ? 'text-red-400' : 'text-blue-400'}`}>{velocity.y.toFixed(3)} m/s</div>
          </div>
          <div>
            <div className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Range</div>
            <div className="text-xl font-bold text-white">{distance.toFixed(1)} m</div>
          </div>
          <div>
            <div className="text-[9px] text-slate-500 uppercase tracking-widest mb-1">Alignment</div>
            <div className="text-xl font-bold text-blue-400">
              {status === 'LOCKED' ? 'OPTIMAL' : `${(100 - (Math.abs(pos.x - 50) + Math.abs(pos.y - 50))).toFixed(1)}%`}
            </div>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="absolute bottom-12 right-12 text-right">
           <div className={`px-4 py-2 rounded font-bold text-sm tracking-[0.2em] inline-block ${status === 'LOCKED' ? 'bg-green-600 text-white' : status === 'CRITICAL' ? 'bg-red-600 text-white' : 'bg-blue-600/30 text-blue-400 border border-blue-500/50'}`}>
             {status}
           </div>
           {status === 'LOCKED' && <div className="mt-2 text-xs text-green-400 font-bold">CAPTURE SUCCESSFUL // LATCHES ENGAGED</div>}
        </div>

        {/* Instructions */}
        {!locked && (
          <div className="absolute top-12 right-12 text-[10px] text-slate-500 bg-black/40 p-4 border border-white/5 rounded">
            <div className="font-bold text-slate-300 mb-2 underline">PILOT CONTROLS</div>
            <div>[W/A/S/D] or [ARROWS] to adjust thrusters</div>
            <div>[GOAL] Align center reticle with target ring</div>
            <div>[REQ] Approach speed must be &lt; 0.1 m/s</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DockingSim;
