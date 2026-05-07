'use client';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export default function MicroplasticDiagram() {
  const [activeStage, setActiveStage] = useState<number | null>(null);

  const stages = [
    {
      id: 1,
      title: "1. Фрагментация",
      icon: "☀️",
      desc: "Под воздействием УФ-излучения солнца, перепадов температур и морских волн, крупный пластиковый мусор распадается на частицы (микропластик размером < 5 мм).",
      color: "from-orange-500/20 to-yellow-500/10",
      borderColor: "border-orange-500/30",
      iconColor: "text-orange-400"
    },
    {
      id: 2,
      title: "2. Распространение",
      icon: "🌊",
      desc: "Легкие частицы разносятся океанскими течениями на тысячи километров, опускаются на глубоководное дно или переносятся атмосферой с каплями дождя.",
      color: "from-blue-500/20 to-cyan-500/10",
      borderColor: "border-blue-500/30",
      iconColor: "text-blue-400"
    },
    {
      id: 3,
      title: "3. Пищевая цепь",
      icon: "🐟",
      desc: "Планктон и рыбы заглатывают микропластик, принимая его за пищу. Токсины и тяжелые металлы накапливаются в их тканях.",
      color: "from-emerald-500/20 to-green-500/10",
      borderColor: "border-emerald-500/30",
      iconColor: "text-emerald-400"
    },
    {
      id: 4,
      title: "4. Влияние на человека",
      icon: "🧍",
      desc: "Через морепродукты, бутилированную воду и воздух микропластик попадает в организм человека. Частицы обнаруживаются даже в крови и тканях.",
      color: "from-purple-500/20 to-pink-500/10",
      borderColor: "border-purple-500/30",
      iconColor: "text-purple-400"
    }
  ];

  return (
    <div className="w-full liquid-glass rounded-3xl p-8 text-left border border-white/5 mt-8 relative overflow-hidden">
      <h3 className="text-2xl font-heading italic text-white mb-2">Путь микропластика</h3>
      <p className="text-white/70 font-light text-sm mb-8">Наведите на этапы, чтобы узнать, как пластик проникает в природную среду.</p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
        {/* Connection line */}
        <div className="hidden md:block absolute top-[50px] left-[10%] right-[10%] h-[2px] bg-white/10 z-0">
           <div className="w-full h-full bg-gradient-to-r from-orange-400/50 via-blue-400/50 to-purple-400/50" />
        </div>

        {stages.map((stage) => (
          <motion.div
            key={stage.id}
            onMouseEnter={() => setActiveStage(stage.id)}
            onMouseLeave={() => setActiveStage(null)}
            className={`relative z-10 flex flex-col items-center p-4 rounded-2xl cursor-pointer transition-all duration-300 ${activeStage === stage.id ? 'bg-white/10 scale-105' : 'bg-black/20 hover:bg-white/5'} border border-white/5`}
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4 bg-gradient-to-br ${stage.color} border ${stage.borderColor} shadow-lg`}>
              <span className={stage.iconColor}>{stage.icon}</span>
            </div>
            
            <h4 className="text-white font-medium text-center mb-3">{stage.title}</h4>
            
            <AnimatePresence>
               {activeStage === stage.id && (
                 <motion.div
                   initial={{ opacity: 0, height: 0 }}
                   animate={{ opacity: 1, height: 'auto' }}
                   exit={{ opacity: 0, height: 0 }}
                   className="overflow-hidden"
                 >
                   <p className="text-[13px] text-white/80 font-light text-center leading-relaxed pb-2">
                     {stage.desc}
                   </p>
                 </motion.div>
               )}
            </AnimatePresence>
            
            {activeStage !== stage.id && (
              <div className="text-[11px] text-white/40 uppercase tracking-wider font-medium mt-2">
                Навести
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
