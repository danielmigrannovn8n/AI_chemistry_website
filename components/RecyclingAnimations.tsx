'use client';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export default function RecyclingAnimations() {
  const [activeMethod, setActiveMethod] = useState<'mechanical' | 'chemical' | 'thermal'>('mechanical');

  return (
    <div className="w-full liquid-glass rounded-3xl p-8 text-left border border-white/5 mt-8 overflow-hidden relative">
      <h3 className="text-2xl font-heading italic text-white mb-6">Способы утилизации традиционных пластиков</h3>
      
      <div className="flex justify-center mb-8">
         <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
           <button 
             onClick={() => setActiveMethod('mechanical')}
             className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeMethod === 'mechanical' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}
           >
             Механический
           </button>
           <button 
             onClick={() => setActiveMethod('chemical')}
             className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeMethod === 'chemical' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}
           >
             Химический
           </button>
           <button 
             onClick={() => setActiveMethod('thermal')}
             className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeMethod === 'thermal' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}
           >
             Термический
           </button>
         </div>
      </div>

      <div className="w-full bg-black/40 rounded-2xl h-[300px] relative border border-white/5 overflow-hidden flex flex-col pt-4">
        
        <AnimatePresence mode="wait">
          {activeMethod === 'mechanical' && <MechanicalRecycling key="mech" />}
          {activeMethod === 'chemical' && <ChemicalRecycling key="chem" />}
          {activeMethod === 'thermal' && <ThermalRecycling key="therm" />}
        </AnimatePresence>

      </div>
    </div>
  );
}

function MechanicalRecycling() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => (s + 1) % 4);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full flex flex-col items-center justify-center p-4">
       <div className="text-white/80 font-light text-sm mb-4 text-center h-10">
         {step === 0 && "1. Сбор и сортировка ПЭТ бутылок"}
         {step === 1 && "2. Измельчение бутылок в мелкие хлопья (флексу)"}
         {step === 2 && "3. Расплавление и экструзия"}
         {step === 3 && "4. Создание новых изделий (наполнитель (синтепон), одежда)"}
       </div>
       <div className="flex-1 w-full flex items-center justify-center relative">
          <AnimatePresence mode="popLayout">
            {step === 0 && (
              <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} className="text-6xl">
                🥤
              </motion.div>
            )}
            {step === 1 && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0, opacity: 0 }} className="flex flex-wrap gap-1 justify-center max-w-[100px]">
                {Array.from({ length: 9 }).map((_, i) => (
                   <motion.div key={i} animate={{ rotate: Math.random() * 180 }} className="w-4 h-4 bg-blue-400/50 rounded-sm clip-path-polygon-[10%_0,100%_20%,80%_100%,0_80%]" />
                ))}
              </motion.div>
            )}
            {step === 2 && (
              <motion.div initial={{ width: 0 }} animate={{ width: "100px" }} exit={{ opacity: 0 }} className="h-6 rounded-full bg-gradient-to-r from-blue-400/50 to-blue-300/80 blur-[2px]" />
            )}
            {step === 3 && (
              <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} className="text-6xl">
                🧥
              </motion.div>
            )}
          </AnimatePresence>
       </div>
    </motion.div>
  )
}

function ChemicalRecycling() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => (s + 1) % 3);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full flex flex-col items-center justify-center p-4">
       <div className="text-white/80 font-light text-sm mb-4 text-center h-10">
         {step === 0 && "1. Исходный полимер (длинные макромолекулы)"}
         {step === 1 && "2. Химическая деполимеризация (воздействие реагентов)"}
         {step === 2 && "3. Расщепление до чистых исходных мономеров"}
       </div>
       <div className="flex-1 w-full flex items-center justify-center relative">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div 
                key="poly"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex items-center"
              >
                <div className="w-20 h-2 bg-white/80 rounded-full flex gap-1 -translate-x-1/2">
                   <div className="w-4 h-full bg-blue-500 rounded-full" />
                   <div className="w-4 h-full bg-blue-500 rounded-full" />
                   <div className="w-4 h-full bg-blue-500 rounded-full" />
                   <div className="w-4 h-full bg-blue-500 rounded-full" />
                </div>
              </motion.div>
            )}
            {step === 1 && (
               <motion.div key="depoly" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center relative gap-2">
                 <div className="absolute inset-0 bg-green-500/20 blur-xl animate-pulse" />
                 <div className="w-4 h-2 bg-blue-500 rounded-full" />
                 <span className="text-green-400 font-bold">+</span>
                 <div className="w-4 h-2 bg-blue-500 rounded-full" />
                 <span className="text-green-400 font-bold">+</span>
                 <div className="w-4 h-2 bg-blue-500 rounded-full" />
               </motion.div>
            )}
            {step === 2 && (
               <motion.div key="monomers" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-4">
                 <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center text-xs">M</div>
                 <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center text-xs">M</div>
                 <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center text-xs">M</div>
               </motion.div>
            )}
          </AnimatePresence>
       </div>
    </motion.div>
  )
}

function ThermalRecycling() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => (s + 1) % 3);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full flex flex-col items-center justify-center p-4">
       <div className="text-white/80 font-light text-sm mb-4 text-center h-10">
         {step === 0 && "1. Пластиковые отходы"}
         {step === 1 && "2. Пиролиз (нагрев без доступа кислорода)"}
         {step === 2 && "3. Образование жидкого синтетического топлива"}
       </div>
       <div className="flex-1 w-full flex items-center justify-center relative">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="waste" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-5xl">
                🗑️
              </motion.div>
            )}
            {step === 1 && (
               <motion.div key="fire" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative text-5xl flex items-center justify-center">
                 <span className="absolute">🗑️</span>
                 <motion.div 
                   animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.2, 1] }} 
                   transition={{ repeat: Infinity, duration: 1 }}
                   className="absolute text-orange-500 z-10"
                 >🔥</motion.div>
               </motion.div>
            )}
            {step === 2 && (
               <motion.div key="fuel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-5xl flex items-center gap-2">
                 🛢️ <span className="text-orange-400 text-3xl">⛽</span>
               </motion.div>
            )}
          </AnimatePresence>
       </div>
    </motion.div>
  )
}
