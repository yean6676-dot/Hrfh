import React from "react";
import { motion } from "motion/react";

export const About = () => {
  return (
    <main className="bg-stone-50 min-h-screen pt-40 pb-40 px-6 md:px-24">
      <div className="max-w-7xl mx-auto architectural-grid border-t border-l border-stone-100">
        <div className="p-12 md:p-24 space-y-32">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="flex flex-col md:flex-row justify-between items-start gap-12"
          >
            <span className="font-sans text-[10px] uppercase tracking-[0.6em] opacity-40">01 / Existence</span>
            <h1 className="font-serif italic text-4xl md:text-7xl tracking-tighter md:w-2/3 leading-tight">
              We define the air between the walls.
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-end">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5 }}
              className="space-y-12"
            >
              <p className="font-sans text-stone-500 leading-relaxed text-sm tracking-wide max-w-sm">
                Stillness & Space is an architectural research unit dedicated to the exploration of structural reductionism. We believe that true luxury lies in the absence of noise—visual, physical, and emotional.
              </p>
              <div className="w-12 h-px bg-stone-950/20" />
              <p className="font-sans text-stone-900/60 leading-relaxed text-sm tracking-wide max-w-sm italic">
                Kyoto / Berlin — Since 2026
              </p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 2 }}
               className="aspect-[4/5] bg-stone-200 overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
                className="w-full h-full object-cover grayscale brightness-95"
                alt="Architectural Study"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="pt-24 border-t border-stone-100 flex flex-col md:flex-row justify-between gap-12 text-[10px] uppercase tracking-[0.5em] text-stone-400"
          >
            <span>Structural Integrity</span>
            <span>Spatial Choreography</span>
            <span>Tactile Permanence</span>
          </motion.div>
        </div>
      </div>
    </main>
  );
};
