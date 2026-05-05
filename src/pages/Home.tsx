import React from "react";
import { motion, useScroll, useTransform } from "motion/react";

const EXHIBITS = [
  {
    id: "01",
    image: "https://images.unsplash.com/photo-1506704911336-7c71e8193a70?auto=format&fit=crop&q=80&w=2000",
    text: "THE WEIGHT OF VOID",
    year: "2026"
  },
  {
    id: "02",
    image: "https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&q=80&w=2000",
    text: "EPHEMERAL LINES",
    year: "2026"
  },
  {
    id: "03",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=2000",
    text: "MONOLITH I",
    year: "2026"
  }
];

export const Home = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <main className="bg-stone-50 overflow-x-hidden">
      {/* Absolute Hero */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ scale, opacity }} className="absolute inset-0 z-0 bg-stone-50 flex items-center justify-center">
            <div className="w-px h-64 bg-stone-900/10" />
        </motion.div>
        <div className="relative z-10 text-center space-y-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-serif italic text-[15vw] leading-none tracking-tighter text-stone-950">
              Stillness
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 1, duration: 2 }}
            className="font-sans text-[10px] uppercase tracking-[1em]"
          >
            Architecture of the Void
          </motion.div>
        </div>
      </section>

      {/* Exhibition Space */}
      <section id="exhibition" className="relative architectural-grid min-h-screen">
        {EXHIBITS.map((item, index) => (
          <div key={item.id} className="min-h-screen w-full flex flex-col items-center justify-center p-6 md:p-24 space-y-12 border-b border-stone-200">
            <div className="w-full max-w-7xl relative group">
              <motion.div 
                initial={{ opacity: 0, scale: 1.05 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-stone-200"
              >
                <img 
                  src={item.image} 
                  alt={item.text}
                  className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 transition-transform duration-[3s] ease-out"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none mix-blend-difference overflow-hidden">
                <motion.h2 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="text-white font-serif italic text-4xl md:text-8xl tracking-tight opacity-80"
                >
                  {item.text}
                </motion.h2>
              </div>

              <div className="flex justify-between mt-8 text-[9px] uppercase tracking-[0.5em] font-sans text-stone-400">
                <span>Ref. {item.id}</span>
                <span>{item.year} — Exhibition</span>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Closing Statement */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="max-w-2xl text-center space-y-20">
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ duration: 2 }}
             className="w-px h-32 bg-stone-900/20 mx-auto"
          />
          <h2 className="font-serif italic text-3xl md:text-5xl leading-tight text-stone-900/80">
            "Space is the breath of art."
          </h2>
          <div className="pt-10">
             <div className="font-sans text-[10px] uppercase tracking-[0.8em] text-stone-300">End of Session</div>
          </div>
        </div>
      </section>
    </main>
  );
};
