'use client';
import { motion } from 'motion/react';
import FadingVideo from '@/components/FadingVideo';
import BlurText from '@/components/BlurText';
import InteractiveSynthesis from '@/components/InteractiveSynthesis';
import LearnMoreSection from '@/components/LearnMoreSection';

export default function SynthesisPage() {
  return (
    <main className="w-full min-h-screen relative flex items-center justify-center pt-24 pb-16 px-6 lg:px-16 overflow-y-auto">
      <FadingVideo
        src="https://www.image2url.com/r2/default/videos/1778128288459-dc6799d3-bc46-4202-bace-43652499b62e.mp4"
        className="fixed inset-0 w-full h-full object-cover z-0"
      />
      <div className="fixed inset-0 bg-black/60 z-0"/> 

      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center">
         <p className="text-sm font-body text-white/80 mb-4 tracking-wide uppercase text-center">// Раздел 3</p>
         <BlurText 
           text="Методы синтеза" 
           className="text-5xl md:text-7xl font-heading italic text-white leading-none mb-10 text-center tracking-tight" 
         />
         <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="text-center text-white/80 font-light max-w-3xl mx-auto mb-16 leading-relaxed">
           Синтез полимеров — это сложный химический процесс превращения низкомолекулярных веществ (мономеров) в высокомолекулярные макромолекулы. Существует два принципиально различных механизма образования полимеров: цепная полимеризация и ступенчатая поликонденсация.
         </motion.p>
         
         <InteractiveSynthesis />

         <div className="flex flex-col gap-8 w-full z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="liquid-glass rounded-3xl p-8 lg:p-12 w-full flex flex-col lg:flex-row gap-8 items-center lg:items-start group">
               <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10 group-hover:scale-105 transition-transform">
                 <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
               </div>
               <div className="flex-1">
                 <h3 className="text-4xl font-heading italic text-white mb-4">Полимеризация</h3>
                 <p className="text-white/80 font-light leading-relaxed text-lg mb-6">
                   Процесс последовательного присоединения молекул мономера друг к другу за счет раскрытия кратных (двойных или тройных) углерод-углеродных связей.
                 </p>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                     <h5 className="text-white font-medium mb-2">Особенности реакции</h5>
                     <ul className="text-sm text-white/70 space-y-2 font-light list-disc pl-4">
                       <li>Протекает по <strong>цепному механизму</strong> (через активные центры: радикалы или ионы).</li>
                       <li>Масса макромолекулы растет мгновенно (доли секунды).</li>
                       <li><strong>Никаких побочных продуктов</strong> не образуется.</li>
                       <li>Элементный состав полимера точно совпадает с составом мономера.</li>
                     </ul>
                   </div>
                   <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                     <h5 className="text-white font-medium mb-2">Условия & Участники</h5>
                     <p className="text-sm text-white/70 font-light leading-relaxed">
                       Для старта реакции нужны <strong>инициаторы</strong> (например, пероксиды) или катализаторы, а также определенные температура и давление. Обычно в эту реакцию вступают алкены и их производные (этилен → полиэтилен, стирол → полистирол, пропилен → полипропилен).
                     </p>
                   </div>
                 </div>

                 <LearnMoreSection 
                   equations={
                     <>
                       <span className="text-white/50">// Пример: Синтез полиэтилена из этилена</span><br/>
                       n CH₂=CH₂ <span className="text-blue-400">→</span> [-CH₂-CH₂-]ₙ
                     </>
                   }
                   mechanism={
                     <ul className="list-disc pl-4 space-y-1">
                       <li><strong>Инициирование:</strong> Распад инициатора на свободные радикалы (R•) и атака на двойную связь мономера, образуя активный центр.</li>
                       <li><strong>Рост цепи:</strong> Быстрое последовательное присоединение молекул мономера друг к другу, при котором активный конец цепи непрерывно перемещается.</li>
                       <li><strong>Обрыв цепи:</strong> Столкновение двух растущих макрорадикалов (рекомбинация) или другие реакции, прерывающие рост.</li>
                     </ul>
                   }
                   examples={
                     <div className="flex gap-2 flex-wrap mt-2">
                       <span className="bg-white/10 px-2 py-1 rounded text-xs">Полиэтилен (ПЭ)</span>
                       <span className="bg-white/10 px-2 py-1 rounded text-xs">Полипропилен (ПП)</span>
                       <span className="bg-white/10 px-2 py-1 rounded text-xs">Поливинилхлорид (ПВХ)</span>
                       <span className="bg-white/10 px-2 py-1 rounded text-xs">Полистирол (ПС)</span>
                       <span className="bg-white/10 px-2 py-1 rounded text-xs">Тефлон (ПТФЭ)</span>
                     </div>
                   }
                 />

               </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="liquid-glass rounded-3xl p-8 lg:p-12 w-full flex flex-col lg:flex-row gap-8 items-center lg:items-start group">
              <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10 group-hover:scale-105 transition-transform">
                 <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
               </div>
               <div className="flex-1">
                 <h3 className="text-4xl font-heading italic text-white mb-4">Поликонденсация</h3>
                 <p className="text-white/80 font-light leading-relaxed text-lg mb-6">
                   Процесс образования полимера путем химического взаимодействия двух или более функциональных групп (например, -OH, -COOH, -NH₂) мономеров.
                 </p>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                     <h5 className="text-white font-medium mb-2">Особенности реакции</h5>
                     <ul className="text-sm text-white/70 space-y-2 font-light list-disc pl-4">
                       <li>Протекает по <strong>ступенчатому механизму</strong> (мономеры реагируют медленно, образуя димеры, затем тримеры и так далее).</li>
                       <li>Всегда сопровождается выделением <strong>побочного низкомолекулярного продукта</strong> (обычно воды $H_2O$, аммиака или $HCl$).</li>
                       <li>Элементный состав полимера отличается от исходной смеси.</li>
                     </ul>
                   </div>
                   <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                     <h5 className="text-white font-medium mb-2">Условия & Участники</h5>
                     <p className="text-sm text-white/70 font-light leading-relaxed">
                       Мономеры должны содержать как минимум две функциональные группы молекулы (бифункциональные соединения). Этим способом синтезируют природные белки, синтетические волокна (нейлон, лавсан, капрон), фенолформальдегидные и эпоксидные смолы.
                     </p>
                   </div>
                 </div>

                 <LearnMoreSection 
                   equations={
                     <>
                       <span className="text-white/50">// Пример: Синтез образования сложных эфиров (Полиэтилентерефталат - ПЭТ)</span><br/>
                       n HO-CH₂-CH₂-OH + n HOOC-C₆H₄-COOH <span className="text-blue-400">→</span><br/>
                       <span className="text-emerald-400">[-O-CH₂-CH₂-O-CO-C₆H₄-CO-]ₙ</span> + 2n H₂O
                     </>
                   }
                   mechanism={
                     <ul className="list-disc pl-4 space-y-1">
                       <li><strong>Ступенчатый рост:</strong> Отдельные мономеры объединяются в димеры (с выделением воды).</li>
                       <li><strong>Взаимодействие олигомеров:</strong> Димеры реагируют с мономерами или другими димерами, образуя тетрамеры и так далее.</li>
                       <li><strong>Постоянное побочное выделение:</strong> На каждом шаге реакции образуется низкомолекулярное вещество, которое часто нужно удалять для сдвига равновесия в сторону полимера.</li>
                     </ul>
                   }
                   examples={
                     <div className="flex gap-2 flex-wrap mt-2">
                       <span className="bg-white/10 px-2 py-1 rounded text-xs">Нейлон</span>
                       <span className="bg-white/10 px-2 py-1 rounded text-xs">Капрон</span>
                       <span className="bg-white/10 px-2 py-1 rounded text-xs">Лавсан (ПЭТ)</span>
                       <span className="bg-white/10 px-2 py-1 rounded text-xs">Кевлар</span>
                       <span className="bg-white/10 px-2 py-1 rounded text-xs">Белки (в природе)</span>
                     </div>
                   }
                 />

               </div>
            </motion.div>
         </div>
      </div>
    </main>
  )
}
