'use client';
import { motion } from 'motion/react';
import FadingVideo from '@/components/FadingVideo';
import BlurText from '@/components/BlurText';
import InteractiveClassification from '@/components/InteractiveClassification';

export default function ClassificationPage() {
  return (
    <main className="w-full min-h-screen relative flex flex-col pt-32 pb-16 px-6 lg:px-16 overflow-y-auto">
      <FadingVideo
        src="https://www.image2url.com/r2/default/videos/1778131811252-ea404637-7018-458f-aa07-6a0af8c5e28a.mp4"
        className="fixed inset-0 w-full h-full object-cover z-0"
      />
      <div className="fixed inset-0 bg-black/60 z-0"/> 

      <div className="relative z-10 max-w-7xl mx-auto w-full">
         <p className="text-sm font-body text-white/80 mb-4 tracking-wide uppercase text-center">// Раздел 2</p>
         <BlurText 
           text="Классификация полимеров" 
           className="text-5xl md:text-7xl font-heading italic text-white leading-none mb-10 text-center tracking-tight" 
         />
         <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="text-center text-white/80 font-light max-w-3xl mx-auto mb-16 leading-relaxed">
           Мир полимеров невероятно разнообразен. Чтобы понимать свойства материалов и правильно подбирать их для различных задач, химики классифицируют ВМС по происхождению, форме макромолекул и поведению при нагревании. Каждая классификация раскрывает отдельный аспект физической химии полимеров.
         </motion.p>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 2.1 */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="liquid-glass rounded-3xl p-8 flex flex-col">
               <h3 className="text-3xl font-heading italic text-white mb-4 border-b border-white/10 pb-4">1. По происхождению</h3>
               <p className="text-xs text-white/60 mb-6 italic">Откуда берутся исходные материалы для синтеза?</p>
               <div className="space-y-6">
                 <div>
                   <strong className="text-white block mb-1">Природные (биополимеры)</strong>
                   <span className="text-sm text-white/80 font-light leading-relaxed block">Создаются живыми организмами. Они образуют основу жизни на Земле. Примеры: белки (состоят из аминокислот), нуклеиновые кислоты (ДНК, РНК), полисахариды (целлюлоза, крахмал), натуральный каучук.</span>
                 </div>
                 <div>
                   <strong className="text-white block mb-1">Искусственные</strong>
                   <span className="text-sm text-white/80 font-light leading-relaxed block">Получаются путем химической модификации природных полимеров для улучшения их свойств (прочности, растворимости). Примеры: вискоза, ацетатное волокно, целлулоид, нитроцеллюлоза.</span>
                 </div>
                 <div>
                   <strong className="text-white block mb-1">Синтетические</strong>
                   <span className="text-sm text-white/80 font-light leading-relaxed block">Создаются «с нуля» человеком на заводах из простых низкомолекулярных веществ (чаще всего продуктов нефтепереработки). Примеры: полиэтилен, капрон, нейлон, ПВХ, полипропилен.</span>
                 </div>
               </div>
            </motion.div>

            {/* 2.2 */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="liquid-glass rounded-3xl p-8 flex flex-col">
               <h3 className="text-3xl font-heading italic text-white mb-4 border-b border-white/10 pb-4">2. По топологии цепи</h3>
               <p className="text-xs text-white/60 mb-6 italic">Как расположены макромолекулы в пространстве?</p>
               <div className="space-y-6">
                 <div>
                   <strong className="text-white block mb-1">Линейные</strong>
                   <span className="text-sm text-white/80 font-light leading-relaxed block">Длинные неразветвленные гибкие цепи. Обладают высокой прочностью на разрыв и способностью к вытяжке. Легко образуют волокна. Примеры: ПНД (полиэтилен низкого давления), капрон.</span>
                 </div>
                 <div>
                   <strong className="text-white block mb-1">Разветвленные</strong>
                   <span className="text-sm text-white/80 font-light leading-relaxed block">Имеют длинные боковые ответвления от основной цепи. Цепи хуже упаковываются, поэтому такие материалы обычно более мягкие и податливые. Примеры: крахмал (амилопектин), ПВД (полиэтилен высокого давления).</span>
                 </div>
                 <div>
                   <strong className="text-white block mb-1">Пространственные (сетчатые)</strong>
                   <span className="text-sm text-white/80 font-light leading-relaxed block">Цепи сшиты между собой прочными химическими связями в единую трехмерную сетку. Не растворяются, обладают высокой твердостью или упругостью. Примеры: резина (вулканизированный каучук), эбонит.</span>
                 </div>
               </div>
            </motion.div>

            {/* 2.3 */}
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="liquid-glass rounded-3xl p-8 flex flex-col md:col-span-2 lg:col-span-1">
               <h3 className="text-3xl font-heading italic text-white mb-4 border-b border-white/10 pb-4">3. По отношению к нагреву</h3>
               <p className="text-xs text-white/60 mb-6 italic">Термомеханические свойства</p>
               <div className="space-y-6">
                 <div>
                   <strong className="text-white block mb-1 text-lg">Термопласты</strong>
                   <span className="text-sm text-white/80 font-light leading-relaxed block mb-2">Имеют преимущественно линейную или слабо разветвленную структуру. Макромолекулы удерживаются вместе слабыми межмолекулярными силами.</span>
                   <span className="text-[13px] text-white/60 font-light block bg-white/5 p-3 rounded-xl border border-white/10">При нагревании эти слабые связи разрушаются, материал размягчается и плавится. При охлаждении — снова твердеет. Идеальны для переработки (литье, экструзия). Примеры: полиэтилен, ПЭТ, полистирол.</span>
                 </div>
                 <div>
                   <strong className="text-white block mb-1 text-lg">Реактопласты</strong>
                   <span className="text-sm text-white/80 font-light leading-relaxed block mb-2">До отверждения пластичны, но при нагревании (или добавлении отвердителя) в них протекает химическая реакция с образованием густой пространственной сетки («сшивание»).</span>
                   <span className="text-[13px] text-white/60 font-light block bg-white/5 p-3 rounded-xl border border-white/10">После отверждения необратимо теряют пластичность. Повторное нагревание приводит лишь к их обугливанию и химическому разрушению. Не поддаются вторичному плавлению. Примеры: эпоксидные, фенолформальдегидные смолы.</span>
                 </div>
               </div>
            </motion.div>

            <InteractiveClassification />

         </div>
      </div>
    </main>
  )
}
