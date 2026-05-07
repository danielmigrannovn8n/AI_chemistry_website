'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import FadingVideo from '@/components/FadingVideo';
import BlurText from '@/components/BlurText';
import VideoModal from '@/components/VideoModal';
import Link from 'next/link';

export default function Home() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <main className="w-full bg-white min-h-screen relative font-body text-white selection:bg-white/30 text-shadow-none overflow-x-hidden">
      
      <VideoModal 
        isOpen={isVideoModalOpen} 
        onClose={() => setIsVideoModalOpen(false)} 
        videoSrc="https://www.image2url.com/r2/default/videos/1778129305851-cf87908f-46ce-434d-bf32-8b3572b98dfb.mp4" 
      />

      {/* --- Section 1: Hero --- */}
      <section className="relative w-full min-h-screen flex flex-col pt-24 pb-8 overflow-hidden bg-white">
        {/* Background Video */}
        <FadingVideo
          src="https://www.image2url.com/r2/default/videos/1778134162255-17108911-1f61-4e75-97a7-84494235a000.mp4"
          className="absolute inset-0 w-full h-full object-contain object-center z-0"
        />

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 mt-12 w-full max-w-4xl mx-auto">
          <motion.div
            initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
            animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
            transition={{ delay: 0.4, ease: 'easeOut' }}
            className="bg-black/5 backdrop-blur-md rounded-full px-4 py-2 flex items-center space-x-3 mb-8 shadow-sm border border-black/10"
          >
            <span className="bg-black text-white px-3 py-1 text-xs font-semibold rounded-full">Химия</span>
            <span className="text-sm text-black/90 font-medium">Урок химии: Полимеры в нашей жизни 2026</span>
          </motion.div>

          <div className="bg-white/60 backdrop-blur-xl p-6 sm:p-8 md:p-12 rounded-[2rem] border border-white/40 shadow-2xl flex flex-col items-center justify-center w-full max-w-4xl mx-auto mt-4 sm:mt-0">
            <BlurText 
              text="Открой Удивительный Мир Полимеров" 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-heading italic text-black font-semibold drop-shadow-sm leading-[1.05] sm:leading-[0.95] max-w-3xl text-center tracking-tight" 
            />

            <motion.p
              initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
              animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              transition={{ delay: 0.8, ease: 'easeOut' }}
              className="mt-6 text-sm sm:text-base md:text-lg text-black/90 font-medium text-center max-w-2xl font-body leading-relaxed px-4"
            >
              Узнайте, как макромолекулы меняют наш мир. От простых пластмасс до высокотехнологичных материалов — погрузитесь в увлекательную химию.
            </motion.p>

            <motion.div
              initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
              animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              transition={{ delay: 1.1, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-8 w-full sm:w-auto px-4"
            >
              <Link href="/intro" className="w-full sm:w-auto justify-center bg-black/80 backdrop-blur-md border border-black/20 rounded-full px-6 py-4 sm:py-3 text-[15px] sm:text-sm font-medium text-white flex items-center gap-2 hover:bg-black transition-colors shadow-lg active:scale-95">
                Начать Изучение
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </Link>
              <button 
                onClick={() => setIsVideoModalOpen(true)} 
                className="w-full sm:w-auto justify-center flex items-center gap-2 text-[15px] sm:text-sm font-medium text-black/90 hover:text-black transition-colors group px-6 py-4 sm:py-2 rounded-full hover:bg-black/5 active:bg-black/10"
              >
                Смотреть Видео
                <svg className="w-5 h-5 sm:w-4 sm:h-4 fill-black group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
            animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
            transition={{ delay: 1.3, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row items-stretch gap-4 mt-12 w-full max-w-xl justify-center"
          >
            <div className="bg-black/10 backdrop-blur-md border border-black/10 shadow-lg p-6 w-full sm:w-[220px] rounded-[1.25rem] flex flex-col justify-between">
              <svg className="w-7 h-7 text-black mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <div>
                <p className="font-heading italic text-black text-4xl font-semibold tracking-[-1px] leading-none mb-2 drop-shadow-sm">7 Мин</p>
                <p className="text-xs text-black/80 font-medium font-body drop-shadow-sm">Среднее время урока</p>
              </div>
            </div>
            <div className="bg-black/10 backdrop-blur-md border border-black/10 shadow-lg p-6 w-full sm:w-[220px] rounded-[1.25rem] flex flex-col justify-between">
              <svg className="w-7 h-7 text-black mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              <div>
                <p className="font-heading italic text-black text-4xl font-semibold tracking-[-1px] leading-none mb-2 drop-shadow-sm">100+</p>
                <p className="text-xs text-black/80 font-medium font-body drop-shadow-sm">Видов полимеров изучено</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Partners */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ delay: 1.4, ease: 'easeOut' }}
          className="relative z-10 w-full flex flex-col items-center gap-6 mt-16"
        >
          <div className="bg-black/10 backdrop-blur-md shadow-sm border border-black/10 rounded-full px-4 py-1.5 text-xs font-semibold text-black/90">
            Применяется в ведущих отраслях по всему миру
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 font-heading italic text-black font-semibold drop-shadow-sm text-2xl md:text-3xl tracking-tight opacity-90 px-4 text-center">
            <span>Медицина</span>
            <span className="hidden sm:inline">·</span>
            <span>Строительство</span>
            <span className="hidden sm:inline">·</span>
            <span>Авиация</span>
            <span className="hidden sm:inline">·</span>
            <span>Электроника</span>
            <span className="hidden sm:inline">·</span>
            <span>Экология</span>
          </div>
        </motion.div>
      </section>

      {/* Белый фон между разделами */}
      <div className="w-full py-16 bg-white flex items-center justify-center relative z-10 border-b border-black/5">
        <h3 className="text-black/40 text-sm font-body uppercase tracking-widest text-center">Продолжить Изучение</h3>
      </div>

      {/* --- Section 2: Capabilities --- */}
      <section className="relative w-full min-h-screen flex flex-col bg-white">
        <FadingVideo
          src="https://www.image2url.com/r2/default/videos/1778134374691-74ae06f3-7838-4b12-aabf-2d8e436eddfb.mp4"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="relative z-10 px-6 md:px-16 lg:px-20 pt-24 pb-16 flex flex-col min-h-screen w-full max-w-[1600px] mx-auto">
          {/* Header */}
          <div className="mb-auto">
            <p className="text-sm font-body text-black/60 mb-6 tracking-wide uppercase font-semibold">
              // Свойства и Применение
            </p>
            <h2 className="font-heading italic text-black font-semibold text-5xl md:text-7xl lg:text-[6rem] leading-[0.95] tracking-tight break-words drop-shadow-md">
              Раскрывая<br/>
              структуру
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            
            {/* Card 1 */}
            <div className="bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl rounded-[1.25rem] p-6 lg:p-8 min-h-[360px] flex flex-col group">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 bg-white/80 backdrop-blur-md shadow-sm border border-black/5 rounded-[0.75rem] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-black shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21H5Zm1-4h12l-3.75-5-3 4L9 13l-3 4Z" />
                  </svg>
                </div>
                <div className="flex flex-wrap justify-end gap-1.5 max-w-[80%]">
                  <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-300 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Крепкий</span>
                  <span className="bg-gradient-to-r from-teal-200 via-emerald-200 to-green-200 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Легкий</span>
                  <span className="bg-gradient-to-r from-amber-200 via-orange-200 to-red-200 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Надежный</span>
                  <span className="bg-gradient-to-r from-pink-200 via-rose-200 to-red-200 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Инновации</span>
                </div>
              </div>
              <div className="flex-1" />
              <div className="mt-8">
                <h3 className="font-heading italic text-black font-semibold text-3xl md:text-4xl tracking-[-1px] leading-none drop-shadow-sm">
                  Прочность и Легкость
                </h3>
                <p className="mt-4 text-sm text-black/80 font-medium font-body leading-snug max-w-[36ch]">
                  Уникальное строение молекул позволяет создавать материалы, которые легче металла, но не уступают ему в прочности. Это будущее инженерии.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl rounded-[1.25rem] p-6 lg:p-8 min-h-[360px] flex flex-col group">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 bg-white/80 backdrop-blur-md shadow-sm border border-black/5 rounded-[0.75rem] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-black shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4 6.47 5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.89-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4Z" />
                  </svg>
                </div>
                <div className="flex flex-wrap justify-end gap-1.5 max-w-[80%]">
                  <span className="bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Быт</span>
                  <span className="bg-gradient-to-r from-cyan-200 via-blue-200 to-indigo-200 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Медицина</span>
                  <span className="bg-gradient-to-r from-slate-300 via-gray-300 to-zinc-400 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Космос</span>
                  <span className="bg-gradient-to-r from-yellow-200 via-amber-200 to-orange-200 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Транспорт</span>
                </div>
              </div>
              <div className="flex-1" />
              <div className="mt-8">
                <h3 className="font-heading italic text-black font-semibold text-3xl md:text-4xl tracking-[-1px] leading-none drop-shadow-sm">
                  Обширное Применение
                </h3>
                <p className="mt-4 text-sm text-black/80 font-medium font-body leading-snug max-w-[36ch]">
                  От пластиковых бутылок до деталей космических кораблей. Полимеры окружают нас повсюду, делая современную жизнь комфортнее.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl rounded-[1.25rem] p-6 lg:p-8 min-h-[360px] flex flex-col group">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 bg-white/80 backdrop-blur-md shadow-sm border border-black/5 rounded-[0.75rem] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-black shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1Zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z" />
                  </svg>
                </div>
                <div className="flex flex-wrap justify-end gap-1.5 max-w-[80%]">
                  <span className="bg-gradient-to-r from-green-300 via-emerald-300 to-teal-300 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Эко</span>
                  <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Защита</span>
                  <span className="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-pink-300 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Будущее</span>
                  <span className="bg-gradient-to-r from-lime-300 via-green-300 to-emerald-300 shadow-sm border border-white/50 text-black rounded-full px-3 py-1 text-[11px] font-semibold font-body whitespace-nowrap">Переработка</span>
                </div>
              </div>
              <div className="flex-1" />
              <div className="mt-8">
                <h3 className="font-heading italic text-black font-semibold text-3xl md:text-4xl tracking-[-1px] leading-none drop-shadow-sm">
                  Экология и Переработка
                </h3>
                <p className="mt-4 text-sm text-black/80 font-medium font-body leading-snug max-w-[36ch]">
                  Изучение методов переработки и создания биоразлагаемых полимеров — ключ к сохранению ресурсов нашей планеты для будущих поколений.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
