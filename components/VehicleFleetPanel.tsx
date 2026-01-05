
import React from 'react';
import { VEHICLE_FLEET } from '../constants';

const VehicleFleetPanel: React.FC = () => {
  return (
    <div className="bg-slate-950/40 border border-blue-900/20 rounded-xl p-4 flex flex-col h-full group hover:bg-slate-900/50 transition-all">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-[10px] font-mono text-blue-400 uppercase tracking-[0.2em] font-bold">Aerospace Fleet Status</h3>
        <span className="text-[8px] text-slate-600 font-mono">MANIFEST_V3</span>
      </div>
      
      <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar">
        {VEHICLE_FLEET.map(vehicle => (
          <div key={vehicle.id} className="border-b border-white/5 pb-2 last:border-0">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-bold text-white">{vehicle.name} <span className="text-slate-500 font-normal">{vehicle.designation}</span></span>
              <span className={`text-[7px] px-1.5 py-0.5 rounded font-black ${
                vehicle.status === 'READY' ? 'text-green-400 bg-green-400/10' :
                vehicle.status === 'FLIGHT' ? 'text-blue-400 bg-blue-400/10' :
                'text-amber-400 bg-amber-400/10'
              }`}>{vehicle.status}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1 bg-slate-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-1000" 
                  style={{ width: `${vehicle.progress}%` }}
                ></div>
              </div>
              <span className="text-[8px] text-slate-600 font-mono">{vehicle.progress}%</span>
            </div>
            <div className="text-[8px] text-slate-500 mt-1 uppercase tracking-widest">{vehicle.site}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehicleFleetPanel;
