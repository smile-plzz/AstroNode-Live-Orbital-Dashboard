
import React from 'react';

const DocsView: React.FC = () => {
  return (
    <div className="w-full h-full overflow-y-auto bg-slate-950 p-10 font-mono text-slate-300 custom-scrollbar">
      <div className="max-w-4xl mx-auto space-y-12">
        <section>
          <h1 className="text-3xl font-black text-blue-400 mb-6 tracking-tighter">ASTRONODE: USER PROTOCOL</h1>
          <p className="text-sm leading-relaxed text-slate-400">
            Welcome to the 2026 iteration of AstroNode. This mission control interface provides real-time telemetry, 
            interactive structural diagnostics, and orbital projection for all currently active space stations 
            in Low Earth Orbit (LEO).
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-blue-400 font-bold uppercase tracking-widest border-b border-blue-900/50 pb-2">Core Systems</h3>
            <ul className="space-y-4 text-xs">
              <li>
                <span className="text-white block font-bold mb-1">Orbital Map</span>
                Sinusoidal ground tracks visualize the projected path of each station. Tracks are updated via TLE (Two-Line Element) sync every 1.2s.
              </li>
              <li>
                <span className="text-white block font-bold mb-1">Station Hub</span>
                Access high-fidelity 3D schematics. X-Ray vision allows analysis of internal pressurized modules and life-support racks.
              </li>
              <li>
                <span className="text-white block font-bold mb-1">Telemetry HUD</span>
                Real-time data jitter is simulated based on estimated sensor noise in high-radiation environments.
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-purple-400 font-bold uppercase tracking-widest border-b border-purple-900/50 pb-2">Special Operations</h3>
            <ul className="space-y-4 text-xs">
              <li>
                <span className="text-white block font-bold mb-1">Docking Simulator</span>
                Manual approach control for SpaceX Crew Dragon and Axiom modules. Required approach velocity: &lt; 0.1 m/s.
              </li>
              <li>
                <span className="text-white block font-bold mb-1">AR Sky-Scan</span>
                Leverage device sensors to identify orbital passes. Starlink trains and space debris clouds are highlighted in secondary optics.
              </li>
              <li>
                <span className="text-white block font-bold mb-1">Mission Briefings</span>
                AI-driven analysis (Gemini v3) summarizes current expedition goals and orbital weather impacts.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-blue-950/20 border border-blue-500/20 p-6 rounded-xl">
          <h3 className="text-xs font-bold text-blue-300 mb-4 uppercase tracking-widest">System Requirements</h3>
          <div className="grid grid-cols-2 gap-4 text-[10px] text-slate-500">
            <div>
              <p className="text-slate-400 mb-1">OS COMPATIBILITY</p>
              <p>Global OS 14.2+ / WebRT 5.0</p>
            </div>
            <div>
              <p className="text-slate-400 mb-1">LATENCY TOLERANCE</p>
              <p>Sub-200ms Uplink Preferred</p>
            </div>
          </div>
        </section>

        <footer className="text-center pt-10 opacity-30">
          <p className="text-[10px]">ASTRONODE DATA PRIVACY PROTOCOL // SECURE_AES_256</p>
          <p className="text-[10px]">COORDINATES PROVIDED BY CELESTRAK API</p>
        </footer>
      </div>
    </div>
  );
};

export default DocsView;
