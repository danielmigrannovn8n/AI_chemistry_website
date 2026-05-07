'use client';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const categories = [
  {
    id: 'linear',
    title: 'Линейные полимеры',
    desc: 'Гибкие, прочные на разрыв. Используются там, где нужна вытяжка и эластичность.',
    examples: [
      { name: 'ПЭТ Бутылка', icon: '🥤', detail: 'Прозрачная, прочная, перерабатываемая.' },
      { name: 'Капроновые нити', icon: '🧵', detail: 'Выдерживают сильное натяжение.' }
    ],
    svg: (
      <svg className="w-full h-12 text-white/50" viewBox="0 0 200 40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 20 C 40 5, 60 35, 100 20 C 140 5, 160 35, 190 20" />
      </svg>
    )
  },
  {
    id: 'branched',
    title: 'Разветвленные',
    desc: 'Цепи с побочными ответвлениями. Более рыхлая упаковка делает их мягче.',
    examples: [
      { name: 'Пакеты ПВД', icon: '🛍️', detail: 'Мягкие и легко тянущиеся пакеты.' },
      { name: 'Пищевая пленка', icon: '🌯', detail: 'Хорошо прилегает и растягивается.' }
    ],
    svg: (
      <svg className="w-full h-12 text-white/50" viewBox="0 0 200 40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 20 C 40 5, 60 35, 100 20 C 140 5, 160 35, 190 20" />
        <path d="M60 20 Q 70 5, 80 10" />
        <path d="M130 25 Q 140 40, 150 35" />
      </svg>
    )
  },
  {
    id: 'network',
    title: 'Сетчатые (Пространственные)',
    desc: 'Сшиты химическими связями в единую сетку. Не плавятся, очень прочные.',
    examples: [
      { name: 'Автомобильные шины', icon: '🛞', detail: 'Вулканизированный каучук (резина).' },
      { name: 'Штепсельные вилки', icon: '🔌', detail: 'Эбонит или термореактивные смолы.' }
    ],
    svg: (
      <svg className="w-full h-12 text-white/50" viewBox="0 0 200 60" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 15 C 40 0, 60 30, 100 15 C 140 0, 160 30, 190 15" />
        <path d="M10 45 C 40 30, 60 60, 100 45 C 140 30, 160 60, 190 45" />
        <line x1="50" y1="18" x2="55" y2="42" />
        <line x1="120" y1="12" x2="115" y2="48" />
        <line x1="170" y1="22" x2="165" y2="45" />
      </svg>
    )
  }
];

export default function InteractiveClassification() {
  const [activeTab, setActiveTab] = useState(categories[0].id);

  const activeCategory = categories.find(c => c.id === activeTab)!;

  return (
    <div className="w-full liquid-glass rounded-[1.5rem] p-6 lg:p-8 flex flex-col mt-8 border border-white/10 lg:col-span-full">
       <div className="flex items-center justify-between mb-6">
         <h4 className="text-xl font-heading italic text-white">Интерактивный эксплорер макромолекул</h4>
         <span className="text-[10px] text-white/50 uppercase tracking-widest hidden sm:block">Интерактив</span>
       </div>
       
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-12">
          <div className="flex flex-col gap-3">
             {categories.map(cat => (
               <button 
                 key={cat.id} 
                 onClick={() => setActiveTab(cat.id)}
                 className={`px-5 py-4 rounded-2xl text-left transition-all duration-300 border ${activeTab === cat.id ? 'bg-white/10 border-white/30 text-white' : 'bg-transparent border-transparent text-white/60 hover:bg-white/5 hover:text-white/90'}`}
               >
                 <div className="font-medium text-lg mb-1">{cat.title}</div>
                 <div className="text-xs font-light line-clamp-2">{cat.desc}</div>
               </button>
             ))}
          </div>

          <div className="lg:col-span-2 bg-black/30 rounded-3xl p-6 lg:p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[300px]">
             <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, scale: 0.95, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.05, filter: 'blur(5px)' }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex flex-col items-center"
                >
                   <div className="w-full max-w-sm mb-8">
                     {activeCategory.svg}
                   </div>
                   
                   <p className="text-white/60 text-sm font-light mb-6 text-center">{activeCategory.desc}</p>
                   
                   <div className="flex flex-wrap justify-center gap-4">
                      {activeCategory.examples.map((ex, i) => (
                        <div key={i} className="bg-white/10 border border-white/20 rounded-2xl p-4 flex items-center gap-4 min-w-[200px] hover:bg-white/20 transition-colors cursor-pointer group">
                           <div className="text-3xl group-hover:scale-110 transition-transform">{ex.icon}</div>
                           <div className="flex flex-col text-left">
                             <div className="text-white text-sm font-medium">{ex.name}</div>
                             <div className="text-white/50 text-xs font-light mt-0.5">{ex.detail}</div>
                           </div>
                        </div>
                      ))}
                   </div>
                </motion.div>
             </AnimatePresence>
          </div>
       </div>
    </div>
  );
}
