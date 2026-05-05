import React from "react";

export const Footer = () => {
  return (
    <footer id="main-footer" className="bg-stone-50 text-stone-950 py-32 px-6 md:px-24 border-t border-stone-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-24">
          <div className="space-y-12">
            <div className="flex flex-col">
              <span className="font-serif italic text-2xl tracking-tight">Stillness & Space</span>
              <span className="font-sans text-[9px] uppercase tracking-[0.5em] text-stone-300 mt-2">Atelier of the Void</span>
            </div>
            <p className="font-sans text-stone-400 text-[10px] uppercase tracking-[0.2em] max-w-xs leading-loose">
              Exploring the invisible relationships between form, light, and the profound weight of empty space.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-24">
            <div className="flex flex-col gap-6 font-sans text-[10px] uppercase tracking-[0.3em] text-stone-400">
              <span className="text-stone-900/10">Location</span>
              <span className="text-stone-900">Kyoto / Berlin</span>
            </div>

            <div className="flex flex-col gap-6 font-sans text-[10px] uppercase tracking-[0.3em] text-stone-400">
              <span className="text-stone-900/10">Archive</span>
              {['Journal', 'Index', 'Lab'].map(item => (
                <a key={item} href="#" className="text-stone-900 hover:opacity-50 transition-opacity">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-32 flex flex-col md:flex-row justify-between items-center gap-6 font-sans text-[9px] uppercase tracking-[0.4em] text-stone-300">
          <span>© 2026 Stillness & Space</span>
          <div className="flex gap-12">
            <a href="#" className="hover:text-stone-950 transition-colors">Privacy</a>
            <a href="#" className="hover:text-stone-950 transition-colors">Legal</a>
          </div>
          <span className="opacity-40">Architectural Agency</span>
        </div>
      </footer>
  );
};
