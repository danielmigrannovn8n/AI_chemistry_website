'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getLinkClasses = (path: string) => {
    const isActive = pathname === path;
    return `px-4 py-2 text-[13px] sm:text-sm font-semibold font-body transition-all duration-300 rounded-full shadow-sm hover:shadow-md ${
      isActive 
        ? 'bg-gradient-to-r from-indigo-200/80 via-purple-200/80 to-emerald-200/80 backdrop-blur-md text-black border border-white/30' 
        : 'bg-white/40 backdrop-blur-md text-black/80 hover:text-black hover:bg-gradient-to-r hover:from-pink-100/80 hover:via-purple-100/80 hover:to-indigo-100/80 border border-black/5'
    }`;
  };

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <nav className="fixed top-4 left-0 right-0 px-4 sm:px-8 lg:px-16 z-50 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 sm:gap-4 pointer-events-auto">
          {pathname !== '/' ? (
            <button aria-label="Назад" onClick={() => router.back()} className="w-10 h-10 sm:w-12 sm:h-12 bg-white/60 backdrop-blur-md border border-white/50 rounded-full flex items-center justify-center hover:bg-white/80 transition-colors shadow-lg" title="Назад">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
          ) : (
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-fuchsia-300 via-cyan-300 to-yellow-300 rounded-full flex items-center justify-center shadow-lg border border-white/50 shrink-0">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
            </div>
          )}

          <button 
            aria-label="Открыть меню"
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden w-10 h-10 sm:w-12 sm:h-12 bg-white/60 backdrop-blur-md border border-white/50 rounded-full flex flex-col items-center justify-center gap-1 hover:bg-white/80 transition-colors shadow-lg"
          >
            <span className="w-4 sm:w-5 h-0.5 bg-black rounded-full" />
            <span className="w-4 sm:w-5 h-0.5 bg-black rounded-full" />
            <span className="w-4 sm:w-5 h-0.5 bg-black rounded-full" />
          </button>
        </div>

        <div className="hidden lg:flex bg-white/40 backdrop-blur-xl border border-white/40 shadow-lg rounded-full px-2 py-2 items-center gap-2 pointer-events-auto">
          <Link href="/intro" className={getLinkClasses('/intro')}>Введение</Link>
          <Link href="/classification" className={getLinkClasses('/classification')}>Классификация</Link>
          <Link href="/synthesis" className={getLinkClasses('/synthesis')}>Получение</Link>
          <Link href="/ecology" className={getLinkClasses('/ecology')}>Экология</Link>
          <Link href="/quiz" className={getLinkClasses('/quiz')}>Тест</Link>
          
          {pathname === '/' && (
            <Link href="/intro" className="bg-gradient-to-r from-fuchsia-200/90 via-cyan-200/90 to-yellow-200/90 text-black px-5 py-2 rounded-full text-sm font-bold flex items-center gap-1 ml-1 whitespace-nowrap hover:opacity-90 transition-opacity shadow-md border border-black/5">
              Начать Урок
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </Link>
          )}
        </div>

        <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center pointer-events-auto shrink-0 drop-shadow-md transition-transform hover:scale-110 duration-500">
          <img 
             src="https://www.image2url.com/r2/default/images/1778136418573-e8121f63-b61b-417e-a144-fabdc2cef23e.png" 
             alt="Polymer Logo" 
             className="w-full h-full object-contain drop-shadow-sm"
          />
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] flex flex-col bg-white/95 backdrop-blur-2xl px-6 py-20 lg:hidden"
          >
            <button 
              aria-label="Закрыть меню"
              onClick={closeMenu}
              className="absolute top-6 right-6 w-12 h-12 bg-black/5 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors"
            >
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>

            <div className="flex flex-col gap-4 mt-8">
              <Link href="/" onClick={closeMenu} className="text-2xl font-heading italic font-semibold text-black py-2 border-b border-black/5">Главная</Link>
              <Link href="/intro" onClick={closeMenu} className="text-2xl font-heading italic font-semibold text-black py-2 border-b border-black/5">Введение</Link>
              <Link href="/classification" onClick={closeMenu} className="text-2xl font-heading italic font-semibold text-black py-2 border-b border-black/5">Классификация</Link>
              <Link href="/synthesis" onClick={closeMenu} className="text-2xl font-heading italic font-semibold text-black py-2 border-b border-black/5">Получение</Link>
              <Link href="/ecology" onClick={closeMenu} className="text-2xl font-heading italic font-semibold text-black py-2 border-b border-black/5">Экология</Link>
              <Link href="/quiz" onClick={closeMenu} className="text-2xl font-heading italic font-semibold text-black py-2">Тест</Link>
            </div>
            
            {pathname === '/' && (
              <Link href="/intro" onClick={closeMenu} className="mt-auto bg-gradient-to-r from-fuchsia-300 via-cyan-300 to-yellow-300 text-black px-6 py-4 rounded-2xl text-center text-lg font-bold flex items-center justify-center gap-2 shadow-lg w-full border border-black/5">
                Начать Урок
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
