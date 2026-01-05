
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import OrbitalMap from './components/OrbitalMap';
import TelemetryPanel from './components/TelemetryPanel';
import LaunchCalendar from './components/LaunchCalendar';
import Modal from './components/Modal';
import LiveView from './components/LiveView';
import DockingSim from './components/DockingSim';
import ARScan from './components/ARScan';
import StationWalkthrough from './components/StationWalkthrough';
import DocsView from './components/DocsView';
import SystemManifest from './components/SystemManifest';
import SolarWeatherStation from './components/SolarWeatherStation';
import CelestialPanel from './components/CelestialPanel';
import OrbitalNewsFeed from './components/OrbitalNewsFeed';
import VehicleFleetPanel from './components/VehicleFleetPanel';
import DeepSpacePanel from './components/DeepSpacePanel';
import ConsoleLog from './components/ConsoleLog';
import { SPACE_STATIONS } from './constants';
import { getSolarWeatherUpdate } from './services/geminiService';

const App: React.FC = () => {
  const [activeStationId, setActiveStationId] = useState<string>(SPACE_STATIONS[0].id);
  const [solarWeather, setSolarWeather] = useState<string>("Loading solar telemetry...");
  const [activeModal, setActiveModal] = useState<'LIVE' | 'DOCK' | 'AR' | 'WALKTHROUGH' | 'DOCS' | 'MANIFEST' | null>(null);
  const [isBooting, setIsBooting] = useState(true);
  const [bootLog, setBootLog] = useState<string[]>([]);
  
  const stationsRef = useRef<HTMLDivElement>(null);
  const launchesRef = useRef<HTMLDivElement>(null);

  const activeStation = SPACE_STATIONS.find(s => s.id === activeStationId) || SPACE_STATIONS[0];

  useEffect(() => {
    const logs = [
      "> INITIALIZING ASTRONODE KERNEL v4.2.0...",
      "> CONNECTING TO TLE_RELAY_04... OK",
      "> CACHING ORBITAL ELEMENTS... OK",
      "> ESTABLISHING GEMINI_UPLINK... ENCRYPTED",
      "> ANALYZING RADIOLOGICAL FLUX... NOMINAL",
      "> SYNCHRONIZING WITH WGS84 GEOID...",
      "> MISSION CONTROL INTERFACE READY."
    ];

    let currentLog = 0;
    const logInterval = setInterval(() => {
      if (currentLog < logs.length) {
        setBootLog(prev => [...prev, logs[currentLog]]);
        currentLog++;
      } else {
        clearInterval(logInterval);
        setTimeout(() => setIsBooting(false), 800);
      }
    }, 250);

    getSolarWeatherUpdate().then(setSolarWeather);
    return () => clearInterval(logInterval);
  }, []);

  const scrollToRef = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isBooting) {
    return (
      <div className="fixed inset-0 bg-[#020406] flex flex-col items-center justify-center font-mono text-blue-500 p-10 z-[1000]">
        <div className="max-w-md w-full">
          <div className="mb-8 flex items-center gap-4">
             <div className="w-12 h-12 bg-blue-600 rounded flex items-center justify-center animate-pulse shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
             </div>
             <h1 className="text-2xl font-black tracking-tighter glow-text-blue">ASTRONODE</h1>
          </div>
          <div className="space-y-1 text-xs opacity-80 min-h-[120px]">
            {bootLog.map((log, i) => (
              <div key={i} className="animate-in slide-in-from-bottom-2 duration-300">
                {log}
              </div>
            ))}
          </div>
          <div className="mt-12 h-1 bg-slate-900 w-full overflow-hidden rounded-full relative">
             <div className="h-full bg-blue-600 animate-[loading_2s_ease-in-out_infinite] shadow-[0_0_15px_rgba(59,130,246,1)]" style={{ width: '30%' }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col select-none relative bg-[#010204] overflow-hidden font-sans text-slate-300 animate-in fade-in duration-1000">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(20,40,80,0.15),_transparent_70%)] -z-10"></div>
      
      <Header 
        onOpenAR={() => setActiveModal('AR')}
        onOpenManifest={() => setActiveModal('MANIFEST')}
        onFocusStations={() => scrollToRef(stationsRef)}
        onFocusLaunches={() => scrollToRef(launchesRef)}
      />

      <main className="flex-1 min-h-0 p-4 md:p-6 grid grid-cols-12 gap-6 overflow-hidden max-w-[2000px] mx-auto w-full">
        
        {/* Primary Visualization Column */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6 overflow-hidden">
          <div className="flex-[3] min-h-0 relative shadow-2xl">
            <OrbitalMap 
              stations={SPACE_STATIONS} 
              activeStationId={activeStationId} 
              onStationSelect={setActiveStationId}
            />
          </div>
          
          <div className="flex-none grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            <div className="md:col-span-2 min-w-[300px] h-48">
              <OrbitalNewsFeed />
            </div>
            <div className="min-w-[200px] h-48"><VehicleFleetPanel /></div>
            <div className="min-w-[200px] h-48"><DeepSpacePanel /></div>
          </div>
        </div>

        {/* Intelligence & Monitoring Column */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-1 touch-pan-y">
          <div 
            ref={stationsRef}
            className="flex-none glass-panel rounded-3xl p-7 shadow-2xl transition-all duration-500 min-h-[400px]"
          >
            <TelemetryPanel 
              station={activeStation} 
              onOpenLiveView={() => setActiveModal('LIVE')}
              onOpenDockingSim={() => setActiveModal('DOCK')}
              onOpenWalkthrough={() => setActiveModal('WALKTHROUGH')}
            />
          </div>
          
          <div className="flex-none h-44 grid grid-cols-1 gap-4">
             <ConsoleLog />
          </div>

          <div 
            ref={launchesRef}
            className="flex-none glass-panel rounded-3xl p-7 shadow-2xl transition-all duration-500 min-h-[350px]"
          >
            <LaunchCalendar />
          </div>

          <div className="flex-none grid grid-cols-2 gap-4 h-44 pb-4">
            <SolarWeatherStation />
            <CelestialPanel />
          </div>
        </div>
      </main>

      <footer className="h-10 flex-none bg-black/90 backdrop-blur-3xl border-t border-blue-900/30 flex items-center px-8 justify-between text-[10px] font-mono text-blue-500/40 uppercase tracking-[0.3em] z-50">
        <div className="flex gap-8 items-center">
          <span className="flex items-center gap-2 hover:text-blue-400 transition-colors cursor-help">
            <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></div>
            EPOCH: {Date.now()}
          </span>
          <span className="hidden md:inline">RAD_LVL: NOMINAL</span>
          <span className="hidden lg:inline text-slate-800">| S_BAND_SYNC: ACTIVE</span>
        </div>
        <div className="flex gap-8 items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors group"
            onClick={() => setActiveModal('DOCS')}
          >
            <span className="group-hover:text-blue-400">INTERFACE: v4.2.0-ROBUST</span>
            <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
          </div>
        </div>
      </footer>

      <Modal isOpen={activeModal === 'LIVE'} onClose={() => setActiveModal(null)} title={`Direct Link: ${activeStation.name}`}>
        <LiveView station={activeStation} />
      </Modal>
      <Modal isOpen={activeModal === 'DOCK'} onClose={() => setActiveModal(null)} title="Orbital Docking Simulator">
        <DockingSim />
      </Modal>
      <Modal isOpen={activeModal === 'AR'} onClose={() => setActiveModal(null)} title="AR Sky-Scan Hud">
        <ARScan />
      </Modal>
      <Modal isOpen={activeModal === 'WALKTHROUGH'} onClose={() => setActiveModal(null)} title={`Structural Analysis: ${activeStation.name}`}>
        <StationWalkthrough station={activeStation} />
      </Modal>
      <Modal isOpen={activeModal === 'DOCS'} onClose={() => setActiveModal(null)} title="User Protocol Documentation">
        <DocsView />
      </Modal>
      <Modal isOpen={activeModal === 'MANIFEST'} onClose={() => setActiveModal(null)} title="Aerospace System Manifest">
        <SystemManifest />
      </Modal>
    </div>
  );
};

export default App;
