'use client';
import { motion } from 'motion/react';
import FadingVideo from '@/components/FadingVideo';
import BlurText from '@/components/BlurText';
import InteractiveEcology from '@/components/InteractiveEcology';
import RecyclingAnimations from '@/components/RecyclingAnimations';
import MicroplasticDiagram from '@/components/MicroplasticDiagram';

export default function EcologyPage() {
  return (
    <main className="w-full min-h-screen relative flex flex-col pt-32 pb-16 px-6 lg:px-16 overflow-y-auto">
      <FadingVideo
        src="https://www.image2url.com/r2/default/videos/1778135650677-ab2a4e2e-dd62-49d1-bd2d-92c5e15b4aeb.mp4"
        className="fixed inset-0 w-full h-full object-cover z-0"
      />
      <div className="fixed inset-0 bg-black/60 z-0"/> 

      <div className="relative z-10 max-w-5xl mx-auto w-full text-center flex flex-col items-center">
         <p className="text-sm font-body text-white/80 mb-4 tracking-wide uppercase">// Раздел 4</p>
         <BlurText 
           text="Экология и Вторичная переработка" 
           className="text-5xl md:text-7xl font-heading italic text-white leading-none mb-8 tracking-tight" 
         />
         
         <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay: 0.4}} className="text-lg text-white/90 font-light max-w-4xl mb-6 leading-relaxed">
           Выдающаяся долговечность синтетических полимеров стала их главным экологическим проклятием. Обычный ПЭТ (бутылки) может разлагаться от 300 до 500 лет, распадаясь под воздействием солнца на опасный <strong>микропластик</strong>, который проникает в воду и пищевые цепи животных. Чтобы решить этот глобальный кризис, наука предлагает два основных пути: внедрение эффективной вторичной переработки (рециклинга) и масштабный переход на экологически чистые биоразлагаемые полимеры.
         </motion.p>
         
         <InteractiveEcology />

         <div className="w-full flex-col flex gap-0 mt-4">
           <MicroplasticDiagram />
           
           <RecyclingAnimations />

           <div className="w-full mt-8">
             <h3 className="text-2xl font-heading italic text-white mb-6 text-left mt-4 border-b border-white/10 pb-4">Биоразлагаемые альтернативы</h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
               <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.5}} className="liquid-glass p-6 rounded-[1.5rem] relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150" />
                  <h4 className="text-xl font-heading italic text-white mb-2 relative z-10">Полилактиды (ПЛА)</h4>
                  <p className="text-[13px] text-white/70 font-light leading-relaxed relative z-10">Синтезируется из молочной кислоты, получаемой путем ферментации кукурузы или тростника. Применяется для 3D-печати, упаковки и биосовместимых медицинских нитей.</p>
               </motion.div>
               <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.6}} className="liquid-glass p-6 rounded-[1.5rem] relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150" />
                  <h4 className="text-xl font-heading italic text-white mb-2 relative z-10">ПГА (Полигидроксиалканоаты)</h4>
                  <p className="text-[13px] text-white/70 font-light leading-relaxed relative z-10">Уникальный класс полиэфиров, синтезируемых непосредственно живыми микроорганизмами (бактериями) в качестве источников энергии. Биоразлагаются даже в обычной морской воде.</p>
               </motion.div>
               <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.7}} className="liquid-glass p-6 rounded-[1.5rem] relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150" />
                  <h4 className="text-xl font-heading italic text-white mb-2 relative z-10">Крахмальные смеси</h4>
                  <p className="text-[13px] text-white/70 font-light leading-relaxed relative z-10">Пластифицированный крахмал с добавлением синтетических биополимеров. Чаще всего используется в виде компостируемых пакетов и одноразовой био-посуды.</p>
               </motion.div>
              </div>
           </div>
         </div>
      </div>
    </main>
  );
}
