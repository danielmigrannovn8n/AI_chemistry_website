'use client';
import { motion } from 'motion/react';
import { useState } from 'react';

const materials = [
  { name: 'Бумага', years: 0.1, icon: '📄', color: 'bg-yellow-500' },
  { name: 'ПГА (Биопластик)', years: 0.5, icon: '🍃', color: 'bg-green-500' },
  { name: 'ПЛА (Биопластик)', years: 2, icon: '♻️', color: 'bg-emerald-500' },
  { name: 'Пакет ПВД', years: 20, icon: '🛍️', color: 'bg-orange-500' },
  { name: 'ПЭТ Бутылка', years: 450, icon: '🥤', color: 'bg-red-500' },
  { name: 'Леска (Нейлон)', years: 600, icon: '🎣', color: 'bg-purple-500' },
];

export default function InteractiveEcology() {
  const [sliderValue, setSliderValue] = useState(0);

  // Map slider 0-100 to years 0-600 logarithmically for spread
  const maxYears = 650;
  const currentYears = (sliderValue / 100) * maxYears;

  return (
    <div className="w-full liquid-glass rounded-[1.5rem] p-6 lg:p-8 flex flex-col border border-white/10 mt-12 mb-8">
       <div className="flex items-center justify-between mb-8">
         <div>
           <h4 className="text-xl font-heading italic text-white">Шкала времени: Разложение материалов</h4>
           <p className="text-xs text-white/60 mt-1 font-light">Сдвиньте ползунок вправо, чтобы увидеть, через сколько лет исчезнут материалы.</p>
         </div>
         <span className="text-[10px] text-white/50 uppercase tracking-widest hidden sm:block">Интерактив</span>
       </div>

       <div className="flex flex-col items-center">
          <div className="text-4xl font-heading italic text-white mb-2">
             {currentYears < 1 ? '< 1' : Math.round(currentYears)} <span className="text-lg text-white/50 ml-1">лет</span>
          </div>

          <input 
            type="range" 
            min="0" 
            max="100" 
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            className="w-full max-w-xl appearance-none bg-white/10 h-2 rounded-full outline-none mt-6 mb-12 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg"
          />

          <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-8 w-full max-w-3xl">
             {materials.map((m, i) => {
                const isDecomposed = currentYears >= m.years;
                return (
                  <div key={i} className="flex flex-col items-center relative gap-2">
                     <motion.div 
                       animate={{ 
                         opacity: isDecomposed ? 0.3 : 1,
                         scale: isDecomposed ? 0.8 : 1,
                         filter: isDecomposed ? 'grayscale(100%)' : 'grayscale(0%)'
                       }}
                       className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg border border-white/10 ${isDecomposed ? 'bg-white/5' : m.color + '/20'}`}
                     >
                       {m.icon}
                     </motion.div>
                     <div className="text-center">
                       <div className="text-sm font-medium text-white">{m.name}</div>
                       <div className="text-xs text-white/50">{m.years} лет</div>
                     </div>
                     {isDecomposed && (
                       <motion.div 
                         initial={{ opacity: 0, scale: 0 }}
                         animate={{ opacity: 1, scale: 1 }}
                         className="absolute top-12 left-1/2 -translate-x-1/2 text-green-400 bg-green-500/20 rounded-full p-1"
                       >
                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                       </motion.div>
                     )}
                  </div>
                );
             })}
          </div>
       </div>
    </div>
  );
}
