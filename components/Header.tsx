
import React, { useState, useEffect } from 'react';

interface HeaderProps {
  onOpenAR: () => void;
  onOpenManifest: () => void;
  onFocusStations: () => void;
  onFocusLaunches: () => void;
}

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

const Header: React.FC<HeaderProps> = ({ onOpenAR, onOpenManifest, onFocusStations, onFocusLaunches }) => {
  const [hasPaidKey, setHasPaidKey] = useState(false);

  useEffect(() => {
    if (window.aistudio) {
      window.aistudio.hasSelectedApiKey().then(setHasPaidKey);
    }
  }, []);

  const handleKeySwap = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasPaidKey(true); // Assume success per instructions
    }
  };

  return (
    <header className="border-b border-blue-900/50 bg-black/80 backdrop-blur-md px-6 py-4 flex justify-between items-center relative z-50">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center glow-blue cursor-pointer" onClick={() => window.location.reload()}>
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tighter glow-text-blue text-blue-400">ASTRONODE</h1>
          <p className="text-[10px] font-mono text-blue-300/60 uppercase tracking-widest">Live Orbital Dashboard v4.2.0</p>
        </div>
      </div>

      <nav className="hidden lg:flex gap-8 items-center text-sm font-mono">
        <button className="text-blue-400 border-b-2 border-blue-400 pb-1 px-1">MAP</button>
        <button 
          onClick={onOpenManifest}
          className="text-slate-400 hover:text-blue-400 transition-colors"
        >
          MANIFEST
        </button>
        <button 
          onClick={onFocusStations}
          className="text-slate-400 hover:text-blue-400 transition-colors"
        >
          STATIONS
        </button>
        <button 
          onClick={onFocusLaunches}
          className="text-slate-400 hover:text-blue-400 transition-colors"
        >
          LAUNCHES
        </button>
        <button 
          onClick={onOpenAR}
          className="text-slate-400 hover:text-blue-400 transition-colors"
        >
          AR SCAN
        </button>
      </nav>

      <div className="flex items-center gap-4">
        <button 
          onClick={handleKeySwap}
          className="hidden sm:flex flex-col items-end mr-4 group"
        >
          <span className={`text-[10px] font-mono transition-colors ${hasPaidKey ? 'text-green-400' : 'text-amber-500 group-hover:text-blue-400'}`}>
            {hasPaidKey ? 'UPLINK: PREMIUM' : 'UPLINK: SHARED (SWITCH?)'}
          </span>
          <span className="text-[10px] text-slate-500 font-mono">SIGNAL: -45dbm</span>
        </button>
        <div className="px-3 py-1 rounded border border-blue-500/30 bg-blue-500/10 text-xs font-mono text-blue-400">
          MAY 24, 2026
        </div>
      </div>
    </header>
  );
};

export default Header;
