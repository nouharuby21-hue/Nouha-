
import React, { useState, useEffect } from 'react';
import ChatInterface from './components/ChatInterface';
import { INITIAL_STORY } from './constants';
import { StoryConfig } from './types';

const App: React.FC = () => {
  // Load config from localStorage or use initial
  const [config, setConfig] = useState<StoryConfig>(() => {
    const saved = localStorage.getItem('spicy_story_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.lore)) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to parse saved config", e);
      }
    }
    return INITIAL_STORY;
  });

  useEffect(() => {
    localStorage.setItem('spicy_story_config', JSON.stringify(config));
  }, [config]);

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#0a0000] selection:bg-red-900/40">
      {/* Navigation Header */}
      <nav className="w-full border-b border-red-900/30 py-6 px-8 flex flex-col md:flex-row justify-between items-center gap-6 glass sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div 
            className="w-12 h-12 bg-gradient-to-br from-red-600 to-orange-500 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.4)] rotate-3 cursor-pointer hover:rotate-0 transition-transform"
          >
            <span className="text-white font-black text-2xl spicy-font">SWI</span>
          </div>
          <div>
            <h1 className="spicy-font text-2xl font-black text-white tracking-tighter cursor-default">
              SPICY<span className="text-red-500">STORIES</span>
            </h1>
            <div className="flex items-center gap-2">
               <span className="text-red-400 text-[10px] uppercase tracking-[0.3em] font-black">
                {config.title}
               </span>
               <span className="text-[8px] bg-red-600/20 text-red-500 px-2 py-0.5 rounded-full font-bold border border-red-900/20">LIVE FEED</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col items-center justify-center p-6 md:p-12 gap-8 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/5 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="w-full flex flex-col items-center animate-in fade-in slide-in-from-bottom-12 duration-700">
          <div className="text-center mb-16">
            <h2 className="spicy-font text-6xl text-white mb-4 font-black italic tracking-tighter uppercase">
              ASK <span className="gradient-text">SWI</span>
            </h2>
            <div className="h-1.5 w-24 bg-red-600 mx-auto rounded-full mb-6"></div>
            <p className="text-red-200/40 text-[10px] uppercase font-black tracking-[0.5em]">Direct Archive Feed</p>
          </div>
          <ChatInterface config={config} />
        </div>
      </main>

      <footer className="w-full py-20 px-8 text-center border-t border-red-900/10 mt-20 bg-black relative">
        <p className="spicy-font font-black italic text-4xl mb-8 gradient-text opacity-50 select-none">STAY SPICY.</p>
        
        <div className="flex flex-col items-center gap-12">
          <div className="text-zinc-800 font-black text-[9px] uppercase tracking-[0.2em]">
            Founding Member: Nouha Rb
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
