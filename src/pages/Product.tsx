import React from "react";
import { motion } from "motion/react";

const PRODUCTS = [
  {
    id: "MODULATION",
    image: "https://images.unsplash.com/photo-1449156001931-829f74742e0b?auto=format&fit=crop&q=80&w=1200",
    desc: "The orchestration of light paths through structural voids."
  },
  {
    id: "INTERVAL",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=1200",
    desc: "Mastering the 'Ma' — the spatial rhythm of human existence."
  },
  {
    id: "PERMANENCE",
    image: "https://images.unsplash.com/photo-1470723710355-95304d8aece4?auto=format&fit=crop&q=80&w=1200",
    desc: "Honest materials chosen for their dignity in aging."
  }
];

export const Product = () => {
  return (
    <main className="bg-stone-50 min-h-screen pt-40 px-6 md:px-24">
      <div className="max-w-7xl mx-auto border-t border-stone-200">
        <div className="py-24 space-y-48">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col md:flex-row justify-between items-end"
          >
             <h1 className="font-serif italic text-6xl md:text-9xl tracking-tighter text-stone-200 leading-none">Catalog</h1>
             <span className="font-sans text-[10px] uppercase tracking-[0.5em] opacity-40 mb-4 px-2 italic">Volume I / 2026</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-48 gap-x-24">
            {PRODUCTS.map((p, i) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, delay: i * 0.2 }}
                className="group cursor-crosshair"
              >
                <div className="aspect-[3/4] overflow-hidden grayscale bg-stone-100">
                  <img 
                    src={p.image} 
                    alt={p.id}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4s]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="mt-12 space-y-6">
                  <h2 className="font-serif italic text-3xl md:text-5xl tracking-tight">{p.id}</h2>
                  <p className="font-sans text-stone-400 text-xs tracking-widest leading-loose max-w-xs">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="h-screen flex items-center justify-center">
             <div className="text-center space-y-12">
                <div className="w-px h-24 bg-stone-900/10 mx-auto" />
                <p className="font-sans text-[10px] uppercase tracking-[0.5em] text-stone-300">Custom Commissions Only</p>
             </div>
          </div>
        </div>
      </div>
    </main>
  );
};
