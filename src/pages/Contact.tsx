import React from "react";
import { motion } from "motion/react";

export const Contact = () => {
  return (
    <main className="bg-stone-50 min-h-screen pt-40 pb-20 px-6 md:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-32">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="md:w-1/2 space-y-24"
        >
          <div className="space-y-6">
            <span className="font-sans text-[10px] uppercase tracking-[0.5em] opacity-40">Contact</span>
            <h1 className="font-serif italic text-5xl md:text-8xl tracking-tighter leading-tight">
              A Dialogue<br />of Form.
            </h1>
          </div>

          <div className="flex flex-col gap-12 font-sans text-xs tracking-[0.2em] text-stone-900/60 leading-loose uppercase">
            <div>
               <div className="text-stone-300 mb-2">Electronic</div>
               <a href="mailto:atelier@stillness-space.com" className="hover:text-stone-950 transition-colors">atelier@stillness-space.com</a>
            </div>
            <div>
               <div className="text-stone-300 mb-2">Telephonic</div>
               <span>+49 (0) 30 123 456 78</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-6 border-t border-stone-100">
               <div>
                  <div className="text-stone-300 mb-2">Studio Kyoto</div>
                  <span className="block italic tracking-normal">Kamigyo-ku, Horikawa-dori</span>
                  <span className="block opacity-40 lowercase">35.0308° N, 135.7516° E</span>
               </div>
               <div>
                  <div className="text-stone-300 mb-2">Atelier Berlin</div>
                  <span className="block italic tracking-normal">Linienstraße, Mitte</span>
                  <span className="block opacity-40 lowercase">52.5283° N, 13.3986° E</span>
               </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5, duration: 1.5 }}
           className="md:w-1/3 w-full"
        >
           <form className="space-y-12">
              <input 
                type="text" 
                placeholder="Identity"
                className="w-full bg-transparent border-stone-200 border-b py-4 focus:outline-none focus:border-stone-900 transition-colors font-serif italic text-xl"
              />
              <input 
                type="email" 
                placeholder="Return Path"
                className="w-full bg-transparent border-stone-200 border-b py-4 focus:outline-none focus:border-stone-900 transition-colors font-serif italic text-xl"
              />
              <textarea 
                placeholder="Message"
                rows={4}
                className="w-full bg-transparent border-stone-200 border-b py-4 focus:outline-none focus:border-stone-900 transition-colors font-serif italic text-xl resize-none"
              />
              <button className="w-full py-6 font-sans text-[10px] uppercase tracking-[0.6em] border border-stone-200 hover:bg-stone-950 hover:text-white transition-all duration-700">
                Transmit
              </button>
           </form>
        </motion.div>
      </div>
    </main>
  );
};
