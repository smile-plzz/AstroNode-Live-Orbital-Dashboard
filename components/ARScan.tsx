
import React, { useRef, useEffect, useState } from 'react';

const ARScan: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [streamActive, setStreamActive] = useState(false);

  const setupCamera = async () => {
    try {
      setError(null);
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("MediaDevices API not supported in this environment.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setStreamActive(true);
      }
    } catch (err: any) {
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setError("Camera access was denied. Please enable camera permissions in your browser settings to use AR features.");
      } else {
        setError("AR_CRITICAL_FAILURE: " + (err.message || "Unknown hardware error"));
      }
      console.error(err);
    }
  };

  useEffect(() => {
    setupCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(t => t.stop());
      }
    };
  }, []);

  return (
    <div className="w-full h-full bg-[#020408] relative overflow-hidden">
      {error ? (
        <div className="absolute inset-0 flex items-center justify-center p-8 text-center font-mono animate-in fade-in duration-500">
          <div className="max-w-md bg-red-950/20 border border-red-500/30 p-8 rounded-3xl backdrop-blur-xl">
            <svg className="w-12 h-12 mx-auto mb-4 text-red-500/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h3 className="text-red-400 font-bold mb-2 uppercase tracking-widest">Permission Link Severed</h3>
            <p className="text-[11px] text-slate-500 mb-6 leading-relaxed">{error}</p>
            <button 
              onClick={setupCamera}
              className="px-6 py-2 bg-red-500/10 border border-red-500/40 text-red-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded hover:bg-red-500 hover:text-white transition-all"
            >
              Retry_Uplink
            </button>
          </div>
        </div>
      ) : (
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className={`w-full h-full object-cover grayscale brightness-[0.3] contrast-150 transition-opacity duration-1000 ${streamActive ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {/* AR Overlays */}
      <div className="absolute inset-0 pointer-events-none font-mono">
        {!error && streamActive && (
          <>
            <div className="absolute top-1/4 left-1/4 flex flex-col gap-2 animate-in slide-in-from-left-4 duration-1000">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full border border-green-400 bg-green-400/20 animate-ping"></div>
                <span className="text-green-400 font-bold text-xs glow-text-green">ISS [TRACKED]</span>
              </div>
              <div className="h-[2px] w-24 bg-gradient-to-r from-green-400 to-transparent"></div>
              <div className="text-[10px] text-green-400/70">Elev: 15.2° | Mag: -3.8 | Az: 312°</div>
            </div>

            <div className="absolute bottom-1/4 right-1/4 flex flex-col items-end gap-2 opacity-40">
              <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">Starlink-88 [G4]</span>
              <div className="h-[1px] w-32 bg-gradient-to-l from-blue-400 to-transparent"></div>
              <div className="text-[9px] text-slate-500">VEL: 7.6KM/S | DIST: 540KM</div>
            </div>
          </>
        )}

        {/* Compass Line */}
        <div className="absolute top-10 left-0 w-full flex justify-center text-slate-500 text-[10px] gap-8 border-b border-white/5 pb-3 bg-black/40 backdrop-blur-sm">
          <span>W</span><span>•</span><span>NW</span><span>•</span><span className="text-blue-400 font-black glow-text-blue">N</span><span>•</span><span>NE</span><span>•</span><span>E</span>
        </div>

        {/* Grid HUD */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
           <div className="w-full h-[0.5px] bg-blue-500/30"></div>
           <div className="h-full w-[0.5px] bg-blue-500/30 absolute"></div>
           <div className="w-64 h-64 border border-blue-500/20 rounded-full"></div>
        </div>

        {/* Framing Corners */}
        <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-blue-500/30"></div>
        <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-blue-500/30"></div>
        <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-blue-500/30"></div>
        <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-blue-500/30"></div>
      </div>

      <div className="scanline"></div>
    </div>
  );
};

export default ARScan;
