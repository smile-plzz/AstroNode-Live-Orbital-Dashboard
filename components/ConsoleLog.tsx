
import React, { useEffect, useState, useRef } from 'react';

const LOG_MESSAGES = [
  "UPLINK_STABLE: Handshake complete with DSN_GOLDSTONE",
  "TELEMETRY_SYNC: Caching state vectors for ISS_EXPEDITION_71",
  "ENVIRONMENTAL: Internal O2 levels at 101.2kPa - NOMINAL",
  "ORBITAL_MECHANICS: TLE update received from CelesTrak relay",
  "SYSTEM: Primary logic core operating at 42.1 GFLOPS",
  "SIGNAL_HANDOVER: Switching to DSN_MADRID in 120s",
  "RADIATION: Proton flux within safety thresholds",
  "SECURITY: Gemini-3-Flash neural link encrypted",
  "LOGISTICS: Dragon-34 docking port thermal check complete",
  "WEATHER: Solar wind speed holding at 412 km/s",
  "GUIDANCE: Attitude control thrusters in stand-by mode"
];

const ConsoleLog: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const addLog = () => {
      const msg = LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)];
      const timestamp = new Date().toLocaleTimeString('en-GB', { hour12: false });
      setLogs(prev => [...prev.slice(-15), `[${timestamp}] ${msg}`]);
    };

    const interval = setInterval(addLog, 4000 + Math.random() * 6000);
    addLog(); // Initial log
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="h-full bg-black/40 border border-blue-900/20 rounded-xl p-4 font-mono overflow-hidden flex flex-col group">
      <div className="flex justify-between items-center mb-2 border-b border-blue-900/20 pb-1">
        <span className="text-[8px] text-blue-400 font-black uppercase tracking-[0.2em]">System_Console // Live_Logs</span>
        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_rgba(34,197,94,1)]"></div>
      </div>
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto custom-scrollbar space-y-1 pr-1"
      >
        {logs.map((log, i) => (
          <div key={i} className="text-[9px] text-slate-500 leading-tight border-l border-blue-900/10 pl-2 animate-in slide-in-from-left-1 duration-500">
            <span className="text-blue-500/40">{log.substring(0, 10)}</span>
            <span className="text-slate-400">{log.substring(10)}</span>
          </div>
        ))}
        {logs.length === 0 && <div className="text-[9px] text-slate-800 italic uppercase">Initializing kernel...</div>}
      </div>
    </div>
  );
};

export default ConsoleLog;
