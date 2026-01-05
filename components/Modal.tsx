
import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-10">
      <div className="relative w-full h-full max-w-7xl bg-slate-950 border border-blue-900/50 shadow-2xl flex flex-col overflow-hidden rounded-2xl">
        {/* Header */}
        <div className="flex-none flex justify-between items-center px-6 py-4 border-b border-blue-900/30 bg-black/50">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
            <h2 className="text-sm font-mono font-bold text-blue-400 tracking-widest uppercase">{title}</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-500 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content - min-h-0 is critical for child scrolling */}
        <div className="flex-1 min-h-0 relative overflow-hidden">
          {children}
        </div>

        {/* Footer */}
        <div className="flex-none px-6 py-3 border-t border-blue-900/20 bg-black/30 flex justify-between items-center">
          <span className="text-[10px] font-mono text-slate-600">ENCRYPTED DATA LINK: ACTIVE</span>
          <span className="text-[10px] font-mono text-slate-500">ASTRONODE // {new Date().getFullYear()}</span>
        </div>
      </div>
    </div>
  );
};

export default Modal;
