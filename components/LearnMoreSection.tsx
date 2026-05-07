'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LearnMoreProps {
  equations: React.ReactNode;
  mechanism: React.ReactNode;
  examples: React.ReactNode;
}

export default function LearnMoreSection({ equations, mechanism, examples }: LearnMoreProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-6 w-full">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl border border-white/10"
      >
        <span>{isOpen ? 'Скрыть подробности' : 'Узнать больше'}</span>
        <svg 
          className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-6">
               <div>
                 <h6 className="text-white font-medium mb-2 opacity-90 border-b border-white/10 pb-2">Химическое уравнение</h6>
                 <div className="text-sm text-white/80 font-light bg-black/30 p-3 rounded-xl border border-white/5 mt-2 font-mono overflow-x-auto">
                   {equations}
                 </div>
               </div>
               
               <div>
                 <h6 className="text-white font-medium mb-2 opacity-90 border-b border-white/10 pb-2">Механизм реакции</h6>
                 <div className="text-sm text-white/70 font-light leading-relaxed mt-2">
                   {mechanism}
                 </div>
               </div>
               
               <div>
                 <h6 className="text-white font-medium mb-2 opacity-90 border-b border-white/10 pb-2">Основные примеры</h6>
                 <div className="text-sm text-white/70 font-light leading-relaxed mt-2">
                   {examples}
                 </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
