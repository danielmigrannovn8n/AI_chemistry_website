'use client';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export default function InteractiveSynthesis() {
  const [step, setStep] = useState(0);

  const reset = () => setStep(0);
  const next = () => setStep(s => Math.min(s + 1, 2));

  return (
    <div className="w-full liquid-glass rounded-[1.5rem] p-6 lg:p-8 flex flex-col border border-white/10 mt-8 mb-8">
       <div className="flex items-center justify-between mb-8">
         <div>
           <h4 className="text-xl font-heading italic text-white">Лаборатория синтеза: Поликонденсация в реальном времени</h4>
           <p className="text-xs text-white/60 mt-1 font-light">Наблюдайте выделение побочного продукта (воды) при соединении мономеров.</p>
         </div>
         <span className="text-[10px] text-white/50 uppercase tracking-widest hidden sm:block">Интерактив</span>
       </div>

       <div className="relative h-64 bg-black/40 rounded-3xl flex items-center justify-center overflow-hidden border border-white/5">
          {/* Reaction Vessel */}
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-full max-w-xl flex items-center justify-center gap-2 lg:gap-4 relative px-4">
                
                {/* Monomer 1 */}
                <motion.div 
                  initial={{ x: -100, opacity: 0 }} 
                  animate={{ x: step > 0 ? 30 : 0, opacity: 1 }} 
                  className="bg-purple-500/20 border border-purple-500/40 px-4 py-2 rounded-xl flex items-center gap-1 z-10"
                >
                  <span className="text-white font-mono">R₁</span>
                  <span className="text-blue-300 font-mono font-bold">-OH</span>
                </motion.div>

                <div className="text-white/30 text-xl font-mono">+</div>

                {/* Monomer 2 */}
                <motion.div 
                  initial={{ x: 100, opacity: 0 }} 
                  animate={{ x: step > 0 ? -30 : 0, opacity: 1 }} 
                  className="bg-emerald-500/20 border border-emerald-500/40 px-4 py-2 rounded-xl flex items-center gap-1 z-10"
                >
                  <span className="text-red-300 font-mono font-bold">H-</span>
                  <span className="text-white font-mono">R₂</span>
                </motion.div>

                {/* Reaction Result */}
                <AnimatePresence>
                  {step === 2 && (
                    <>
                      {/* Formed Bond overlay */}
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.5 }} 
                        animate={{ opacity: 1, scale: 1 }} 
                        className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20 w-8 h-2 bg-gradient-to-r from-purple-500 to-emerald-500 rounded-full"
                      />
                      
                      {/* Water Molecule Drops Away */}
                      <motion.div 
                        initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                        animate={{ opacity: 0, y: 100, scale: 0.5 }}
                        transition={{ duration: 1.5, ease: 'easeIn' }}
                        className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center mt-4"
                      >
                         <div className="bg-blue-500/20 backdrop-blur-md border border-blue-400/50 text-blue-200 px-3 py-1 rounded-full font-mono text-sm tracking-widest shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                           H₂O
                         </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: -60 }}
                        className="absolute left-1/2 -translate-x-1/2 top-1/2 font-mono text-white/60 text-xs whitespace-nowrap"
                      >
                         Полимер R₁-R₂
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
             </div>
          </div>
       </div>

       <div className="flex items-center justify-center gap-4 mt-6">
          {step === 0 && (
             <button onClick={next} className="px-6 py-2.5 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-colors text-sm">
                Сблизить мономеры
             </button>
          )}
          {step === 1 && (
             <button onClick={next} className="px-6 py-2.5 bg-blue-500 text-white font-semibold rounded-full hover:bg-blue-400 transition-colors shadow-[0_0_15px_rgba(59,130,246,0.3)] text-sm">
                Запустить поликонденсацию
             </button>
          )}
          {step === 2 && (
             <button onClick={reset} className="px-6 py-2.5 liquid-glass-strong text-white font-medium rounded-full hover:bg-white/10 transition-colors text-sm">
                Повторить эксперимент
             </button>
          )}
       </div>
    </div>
  );
}
