import { useState } from 'react';
import MobileView from './components/MobileView';
import CommandCenter from './components/CommandCenter';

export default function App() {
  const [view, setView] = useState<'mobile' | 'dashboard'>('mobile');

  return (
    <div className="size-full bg-[#1a1a1a]">
      {/* Selector de vista */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 flex gap-2 sm:gap-3">
        <button
          onClick={() => setView('mobile')}
          className={`px-3 py-2 sm:px-6 sm:py-3 rounded-lg font-bold text-sm sm:text-lg transition-all ${
            view === 'mobile'
              ? 'bg-[#0055FF] text-white shadow-[0_0_20px_rgba(0,85,255,0.6)]'
              : 'bg-[#1a1a1a] text-white/60 hover:text-white border-2 border-[#333]'
          }`}
        >
          <span className="hidden sm:inline">📱 APP MÓVIL</span>
          <span className="sm:hidden">📱 APP</span>
        </button>
        <button
          onClick={() => setView('dashboard')}
          className={`px-3 py-2 sm:px-6 sm:py-3 rounded-lg font-bold text-sm sm:text-lg transition-all ${
            view === 'dashboard'
              ? 'bg-[#00FF66] text-black shadow-[0_0_20px_rgba(0,255,102,0.6)]'
              : 'bg-[#1a1a1a] text-white/60 hover:text-white border-2 border-[#333]'
          }`}
        >
          <span className="hidden sm:inline">💻 COMMAND CENTER</span>
          <span className="sm:hidden">💻 PANEL</span>
        </button>
      </div>

      {/* Contenido principal */}
      <div className="size-full">
        {view === 'mobile' ? <MobileView /> : <CommandCenter />}
      </div>
    </div>
  );
}