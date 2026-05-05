import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Product', path: '/product' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <nav id="main-nav" className="fixed top-0 left-0 w-full z-50 p-6 md:p-12 flex justify-between items-start mix-blend-difference pointer-events-none">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="pointer-events-auto"
        >
          <Link to="/" className="flex flex-col">
            <span className="font-serif italic text-lg md:text-xl tracking-tight text-white">Stillness & Space</span>
          </Link>
        </motion.div>

        <motion.button 
          id="menu-toggle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto p-2 focus:outline-none"
        >
          <div className="flex flex-col items-end gap-2 overflow-hidden">
            <div className="w-6 h-[0.5px] bg-white" />
            <div className="w-6 h-[0.5px] bg-white translate-x-2" />
          </div>
        </motion.button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            id="overlay-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-stone-950 flex flex-col justify-center items-center text-white p-10"
          >
            <button 
              id="close-menu"
              onClick={() => setIsOpen(false)}
              className="absolute top-10 right-10 p-2 hover:opacity-50 transition-opacity"
            >
              <X size={32} strokeWidth={1} />
            </button>

            <ul className="space-y-8 text-center">
              {navItems.map((item, i) => (
                <motion.li 
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link 
                    to={item.path} 
                    onClick={() => setIsOpen(false)}
                    className={`font-serif text-4xl md:text-6xl italic hover:text-stone-400 transition-colors ${location.pathname === item.path ? 'text-stone-400' : ''}`}
                  >
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end font-sans text-[10px] uppercase tracking-[0.3em] opacity-40">
              <span>EST. 2026</span>
              <span>Architecture of silence</span>
              <span>All rights reserved</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
