'use client';
import { motion } from 'motion/react';
import FadingVideo from '@/components/FadingVideo';
import BlurText from '@/components/BlurText';
import PolymerAnimation from '@/components/PolymerAnimation';

export default function IntroPage() {
  return (
    <main className="w-full min-h-screen relative flex items-center justify-center pt-24 pb-16 px-4">
      <FadingVideo
        src="https://www.image2url.com/r2/default/videos/1778128288459-dc6799d3-bc46-4202-bace-43652499b62e.mp4"
        className="fixed inset-0 w-full h-full object-cover z-0"
      />
      <div className="fixed inset-0 bg-black/40 z-0"/> 
      
      <div className="relative z-10 max-w-6xl w-full flex flex-col gap-12 items-center lg:items-start mx-auto mt-4 pt-10">
        <div className="text-center lg:text-left w-full">
           <p className="text-sm font-body text-white/80 mb-4 tracking-wide uppercase">// Раздел 1</p>
           <BlurText 
             text="Введение в химию ВМС" 
             className="text-5xl md:text-6xl font-heading italic text-white leading-tight mb-8" 
           />
           <div className="flex flex-col lg:flex-row gap-8 items-start justify-between w-full">
             <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-white/90 font-light font-body max-w-2xl leading-relaxed"
             >
               Полимеры — это высокомолекулярные соединения (ВМС), молекулы которых состоят из огромного числа многократно повторяющихся структурных звеньев. Их молекулярная масса может достигать миллионов дальтон. Полимеры определяют облик современного мира: от структуры нашей ДНК до высокотехнологичных материалов в аэрокосмической отрасли. Особые свойства ВМС — эластичность, прочность, диэлектрические характеристики — обусловлены именно их гигантскими размерами и цепным строением.
             </motion.p>
             <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="hidden lg:block w-px h-full bg-white/20"
             />
             <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-sm text-white/70 font-light font-body max-w-md leading-relaxed hidden lg:block"
             >
               <span>Интересный факт:</span> Термин «полимерия» был введен еще в 1832 году Йёнсом Якобом Берцелиусом, но истинная макромолекулярная природа полимеров была доказана лишь в 1920-х годах Германом Штаудингером, что положило начало современной науке о синтетических материалах.
             </motion.p>
           </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full mt-4">
          <div className="flex flex-col gap-4">
             <motion.div
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.6 }}
               className="liquid-glass p-6 rounded-[1.5rem]"
             >
                <h3 className="text-2xl font-heading italic text-white mb-2">Мономеры</h3>
                <p className="text-sm text-white/80 font-light">Низкомолекулярные вещества, из которых образуются полимеры.</p>
             </motion.div>

             <motion.div
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.8 }}
               className="liquid-glass p-6 rounded-[1.5rem]"
             >
                <h3 className="text-2xl font-heading italic text-white mb-2">Структурное звено</h3>
                <p className="text-sm text-white/80 font-light">Многократно повторяющаяся группа атомов в макромолекуле.</p>
             </motion.div>

             <motion.div
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 1.0 }}
               className="liquid-glass p-6 rounded-[1.5rem]"
             >
                <h3 className="text-2xl font-heading italic text-white mb-2">Степень полимеризации (n)</h3>
                <p className="text-sm text-white/80 font-light">Число, показывающее количество мономерных звеньев в одной цепи.</p>
             </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="flex h-full items-start"
          >
            <PolymerAnimation />
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="w-full mt-8 liquid-glass rounded-[1.5rem] p-6 lg:p-10 mb-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/2 aspect-video rounded-2xl overflow-hidden border border-white/20 bg-black relative group">
              <video 
                src="https://www.image2url.com/r2/default/videos/1778129305851-cf87908f-46ce-434d-bf32-8b3572b98dfb.mp4" 
                controls 
                className="w-full h-full object-cover" 
                poster="/video-poster.jpg"
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col gap-4 text-left">
              <h3 className="text-3xl font-heading italic text-white mb-2">Видеоурок</h3>
              <p className="text-white/80 font-light leading-relaxed text-sm">
                Посмотрите короткое видео, в котором наглядно объясняются основные концепции химии высокомолекулярных соединений. Узнайте, как из простых кирпичиков (мономеров) получаются сложнейшие материалы современности.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
