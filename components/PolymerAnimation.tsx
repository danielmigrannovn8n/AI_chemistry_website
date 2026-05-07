'use client';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { useState } from 'react';

export default function PolymerAnimation() {
  const [isPolymerized, setIsPolymerized] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  return (
    <div className="w-full liquid-glass rounded-[1.5rem] p-6 flex flex-col items-center justify-center min-h-[320px] mt-8 overflow-hidden relative">
      <div className="absolute top-4 left-4 flex gap-4 z-20">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
          <input type="range" min="0.5" max="2" step="0.1" value={zoom} onChange={e => setZoom(parseFloat(e.target.value))} className="w-20" />
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          <input type="range" min="-180" max="180" step="5" value={rotation} onChange={e => setRotation(parseFloat(e.target.value))} className="w-20" />
        </div>
      </div>

      <div className="flex items-center justify-center w-full h-48 relative perspective-1000">
        <label className="absolute -top-2 right-2 text-[10px] text-white/50 tracking-wider font-body uppercase">Интерактивная модель</label>
        
        <motion.div 
          animate={{ scale: zoom, rotateZ: rotation }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="flex items-center justify-center w-full h-full"
        >
          {!isPolymerized ? (
            <div className="flex gap-4 md:gap-8">
               <Monomer delay={0} />
               <Monomer delay={0.2} />
               <Monomer delay={0.4} />
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 0.5 }}
              className="flex items-center"
            >
              <div className="w-4 md:w-8 h-[2px] bg-white/50 relative">
                <span className="absolute -top-6 left-0 text-[10px] text-white/40">Свободные валентности</span>
              </div>
              <div className="flex border-x-2 border-white/40 px-1 relative group cursor-pointer">
                <span className="absolute -bottom-5 right-0 translate-x-full text-white/80 italic text-lg leading-none font-heading">n</span>
                <PolymerUnit />
                <PolymerUnit />
                <PolymerUnit />
                <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 text-white text-[11px] px-3 py-1.5 rounded-full whitespace-nowrap backdrop-blur-md z-20 pointer-events-none border border-white/10 flex flex-col items-center">
                  <span className="font-medium">Макромолекула</span>
                  <span className="text-white/70 font-mono text-[9px] mt-0.5">(-CH₂-CH₂-)ₙ полиэтилен</span>
                </div>
              </div>
              <div className="w-4 md:w-8 h-[2px] bg-white/50" />
            </motion.div>
          )}
        </motion.div>
      </div>

      <button 
        onClick={() => setIsPolymerized(!isPolymerized)}
        className="mt-6 px-6 py-2.5 liquid-glass-strong rounded-full text-white text-sm hover:bg-white/10 transition-colors flex items-center gap-2 font-medium"
      >
        {isPolymerized ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Разорвать связи
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
              Полимеризация
            </>
        )}
      </button>

      <div className="mt-4 text-white/80 text-[13px] font-light text-center h-10 flex items-center">
        {isPolymerized 
          ? "Двойные связи разорвались, образовав единую макромолекулу из множества структурных звеньев." 
          : "Наведите на молекулы или используйте ползунки масштаба и вращения. Нажмите кнопку, чтобы объединить мономеры этилена в полиэтилен."}
      </div>
    </div>
  );
}

function Monomer({ delay }: { delay: number }) {
  return (
    <motion.div 
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col items-center group relative cursor-pointer"
    >
       <div className="flex items-center gap-1 md:gap-1.5 px-2 md:px-3 py-2 rounded-lg hover:bg-white/5 transition-colors">
         <span className="text-white text-base md:text-lg font-mono">CH₂</span>
         <div className="flex flex-col gap-[3px]">
           <div className="w-3 md:w-4 h-[2px] bg-white group-hover:bg-blue-400 transition-colors" />
           <div className="w-3 md:w-4 h-[2px] bg-white group-hover:bg-blue-400 transition-colors" />
         </div>
         <span className="text-white text-base md:text-lg font-mono">CH₂</span>
       </div>
       <div className="absolute -top-14 opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 text-white text-[11px] px-3 py-1.5 rounded-xl whitespace-nowrap backdrop-blur-md pointer-events-none border border-white/10 flex flex-col items-center z-10 shadow-xl">
         <span className="font-medium">Мономер</span>
         <span className="text-white/70 font-mono text-[9px] mt-0.5">CH₂=CH₂ (Этилен)</span>
       </div>
    </motion.div>
  )
}

function PolymerUnit() {
  return (
    <div className="flex items-center group/unit relative cursor-pointer hover:bg-white/5 transition-colors px-0.5 md:px-1 py-1 rounded-sm">
       <div className="w-2 md:w-3 h-[2px] bg-white/50" />
       <div className="flex items-center gap-0.5 md:gap-1 px-1">
         <span className="text-white text-base md:text-lg font-mono">CH₂</span>
         <div className="w-2 md:w-3 h-[2px] bg-white group-hover/unit:bg-green-400 transition-colors" />
         <span className="text-white text-base md:text-lg font-mono">CH₂</span>
       </div>
       <div className="w-2 md:w-3 h-[2px] bg-white/50" />
       
       <div className="absolute -top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover/unit:opacity-100 transition-opacity whitespace-nowrap bg-white/10 text-white text-[11px] px-3 py-1.5 rounded-xl z-10 backdrop-blur-md pointer-events-none border border-white/10 flex flex-col items-center shadow-xl">
         <span className="font-medium">Структурное звено</span>
         <span className="text-white/70 font-mono text-[9px] mt-0.5">-CH₂-CH₂-</span>
       </div>
    </div>
  )
}
